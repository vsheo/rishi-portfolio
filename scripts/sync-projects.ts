/**
 * Fills projects in src/lib/data/projects.json from their GitHub repo.
 *
 * Only projects with a `github` field ('owner/name') are touched. The script writes `repo`,
 * `live`, `tags`, a missing `title`, and a missing or placeholder `description`. Everything
 * else (context, badge, screenshot) stays as written by hand.
 *
 *   npm run sync:projects                          sync and write projects.json
 *   npm run sync:projects -- --dry-run             sync and report, but do not write
 *   npm run sync:projects -- --force-description   also replace descriptions written by hand
 *   npm run sync:projects -- --list <user>         list repos of <user> that no project links to
 *
 * GITHUB_TOKEN (optional, from .env) raises the rate limit from 60 to 5000 calls per hour.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type ProjectEntry = { [key: string]: Json };

interface Repo {
	name: string;
	full_name: string;
	html_url: string;
	homepage: string | null;
	topics?: string[];
	description: string | null;
	fork: boolean;
	archived: boolean;
	pushed_at: string | null;
}

type DescriptionSource = 'kept' | 'readme' | 'repo' | 'empty' | 'kept-nothing-found';

interface SyncResult {
	project: ProjectEntry;
	lines: [string, string][];
	descriptionSource: DescriptionSource;
}

const PROJECTS_FILE = path.resolve(import.meta.dirname, '../src/lib/data/projects.json');
const PROJECTS_FILE_LABEL = 'src/lib/data/projects.json';
const API = 'https://api.github.com';

// Same order as ProjectData in src/lib/data/projects.ts; new keys are added in this order.
const KEY_ORDER = [
	'id',
	'github',
	'title',
	'context',
	'badge',
	'description',
	'tags',
	'live',
	'repo',
	'screenshot'
];

// Fields the user fills in by hand, listed at the end when they are still missing.
const HAND_WRITTEN = ['context', 'badge', 'screenshot', 'description'];

// Matches the Prettier config: tabs count as 2 columns, lines up to 100 columns.
const PRINT_WIDTH = 100;
const TAB_WIDTH = 2;

const DESCRIPTION_MAX = 240;
const PARAGRAPH_MIN = 40;

const token = process.env.GITHUB_TOKEN?.trim() || undefined;
let rateLimit: { remaining: string; limit: string } | undefined;

class RateLimitError extends Error {}
class StopError extends Error {}

// ---------------------------------------------------------------------------------------------
// GitHub API
// ---------------------------------------------------------------------------------------------

async function request(
	pathOrUrl: string,
	accept = 'application/vnd.github+json'
): Promise<Response> {
	const headers: Record<string, string> = {
		Accept: accept,
		'X-GitHub-Api-Version': '2022-11-28',
		'User-Agent': 'portfolio-sync-projects'
	};
	if (token) headers.Authorization = `Bearer ${token}`;

	const url = pathOrUrl.startsWith('https://') ? pathOrUrl : API + pathOrUrl;
	const response = await fetch(url, { headers });

	const remaining = response.headers.get('x-ratelimit-remaining');
	const limit = response.headers.get('x-ratelimit-limit');
	if (remaining !== null && limit !== null) rateLimit = { remaining, limit };

	if (
		response.status === 429 ||
		(response.status === 403 && (remaining === '0' || response.headers.has('retry-after')))
	) {
		throw new RateLimitError();
	}
	if (response.status === 401) {
		throw new StopError(
			'GitHub rejected GITHUB_TOKEN (401). Check the token in .env, or remove it to use the public API.'
		);
	}
	return response;
}

async function fetchRepo(fullName: string): Promise<Repo> {
	const response = await request(`/repos/${fullName}`);
	if (response.status === 404) {
		throw new Error('repo not found, or it is private and the token has no access (404)');
	}
	if (!response.ok) throw new Error(`GitHub answered ${response.status} for the repo`);
	return (await response.json()) as Repo;
}

async function fetchReadme(fullName: string): Promise<string | undefined> {
	const response = await request(`/repos/${fullName}/readme`, 'application/vnd.github.raw');
	if (response.status === 404) return undefined;
	if (!response.ok) throw new Error(`GitHub answered ${response.status} for the README`);
	return response.text();
}

async function fetchUserRepos(user: string): Promise<Repo[]> {
	const repos: Repo[] = [];
	let next: string | undefined =
		`/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`;

	while (next) {
		const response = await request(next);
		if (response.status === 404) throw new StopError(`GitHub user "${user}" not found.`);
		if (!response.ok) throw new StopError(`GitHub answered ${response.status} for the repo list.`);
		repos.push(...((await response.json()) as Repo[]));
		next = response.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
	}
	return repos;
}

// ---------------------------------------------------------------------------------------------
// Description from the README
// ---------------------------------------------------------------------------------------------

const BLOCK_BREAK = '';

/** Reduces a README to its prose paragraphs, without headings, code, images, tables or lists. */
function readmeParagraphs(markdown: string): string[] {
	let text = markdown.replace(/^﻿/, '').replace(/\r\n?/g, '\n');

	text = text.replace(/^---\n[\s\S]*?\n(?:---|\.\.\.)\n/, ''); // front matter
	text = text.replace(/<!--[\s\S]*?-->/g, ''); // HTML comments
	text = text.replace(/<(h[1-6]|pre|code|table|picture)\b[^>]*>[\s\S]*?<\/\1>/gi, '\n\n'); // HTML headings, code, tables
	text = text.replace(/<\/?[a-z][^>]*>/gi, ' '); // remaining HTML tags

	const lines: string[] = [];
	let fence: string | undefined;
	let inList = false;

	for (const rawLine of text.split('\n')) {
		const line = rawLine.trimEnd();

		// Code blocks: fenced, or indented by four spaces or a tab.
		const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})/);
		if (fence) {
			if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length) {
				fence = undefined;
			}
			continue;
		}
		if (fenceMatch) {
			fence = fenceMatch[1];
			lines.push(BLOCK_BREAK);
			continue;
		}

		if (line.trim() === '') {
			inList = false;
			lines.push(BLOCK_BREAK);
			continue;
		}

		// A list item, and the lines that continue it.
		if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
			inList = true;
			lines.push(BLOCK_BREAK);
			continue;
		}
		if (inList) continue;

		if (/^( {4}|\t)/.test(line)) {
			lines.push(BLOCK_BREAK);
			continue;
		}

		// ATX headings, horizontal rules, tables and link reference definitions.
		if (
			/^ {0,3}#{1,6}(\s|$)/.test(line) ||
			/^ {0,3}([-*_])(\s*\1){2,}\s*$/.test(line) ||
			/^\s*\|/.test(line) ||
			(line.match(/\|/g) ?? []).length >= 2 ||
			/^ {0,3}\[[^\]]+\]:\s/.test(line)
		) {
			lines.push(BLOCK_BREAK);
			continue;
		}

		// Setext heading underline: the line above was a heading.
		if (/^ {0,3}(=+|-+)\s*$/.test(line)) {
			if (lines.length > 0 && lines[lines.length - 1] !== BLOCK_BREAK) lines.pop();
			lines.push(BLOCK_BREAK);
			continue;
		}

		lines.push(line.replace(/^\s*(>\s?)+/, ''));
	}

	const paragraphs: string[] = [];
	let current: string[] = [];
	for (const line of [...lines, BLOCK_BREAK]) {
		if (line !== BLOCK_BREAK) {
			current.push(line);
			continue;
		}
		if (current.length > 0) paragraphs.push(cleanInline(current.join(' ')));
		current = [];
	}
	return paragraphs.filter((paragraph) => paragraph !== '');
}

/** Removes images and badges, turns links into their text, and strips emphasis and code marks. */
function cleanInline(text: string): string {
	return text
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
		.replace(/!\[[^\]]*\]\[[^\]]*\]/g, '') // reference images
		.replace(/\[\s*\]\([^)]*\)/g, '') // links left empty by a removed badge
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // [text](url)
		.replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1') // [text][ref]
		.replace(/[*_`]/g, '')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/\s+/g, ' ')
		.trim();
}

/** The first two sentences of a text, at most DESCRIPTION_MAX characters. */
function shorten(text: string): string {
	// A sentence ends at . ! or ? followed by a space, so '+page.svelte' does not end one.
	const sentences = text.match(/[\s\S]+?[.!?]+["')\]]*(?=\s|$)|[\s\S]+$/g) ?? [text];
	const result = sentences.slice(0, 2).join('').replace(/\s+/g, ' ').trim();
	if (result.length <= DESCRIPTION_MAX) return result;

	const cut = result.slice(0, DESCRIPTION_MAX); // leaves room for the ellipsis
	const lastSpace = cut.lastIndexOf(' ');
	const atWord = lastSpace > 0 ? cut.slice(0, lastSpace) : cut.slice(0, DESCRIPTION_MAX - 1);
	return `${atWord.replace(/[\s,;:.!?–—-]+$/, '')}…`;
}

function descriptionFromReadme(markdown: string): string {
	const paragraph = readmeParagraphs(markdown).find((p) => p.length >= PARAGRAPH_MIN);
	return paragraph ? shorten(paragraph) : '';
}

// ---------------------------------------------------------------------------------------------
// Syncing one project
// ---------------------------------------------------------------------------------------------

/** 'profile-card' → 'Profile card'. */
function readableTitle(name: string): string {
	const words = name.replace(/[-_.]+/g, ' ').trim();
	return words.charAt(0).toUpperCase() + words.slice(1);
}

function isPlaceholder(value: Json | undefined): boolean {
	return typeof value !== 'string' || value.trim() === '' || value.trim().startsWith('[');
}

function same(a: Json | undefined, b: Json | undefined): boolean {
	return JSON.stringify(a) === JSON.stringify(b);
}

function status(before: Json | undefined, after: Json | undefined): string {
	if (before === undefined) return 'added';
	return same(before, after) ? 'unchanged' : 'updated';
}

/** Keeps the existing key order; new keys go at the end, in the order of KEY_ORDER. */
function applyUpdates(project: ProjectEntry, updates: ProjectEntry): ProjectEntry {
	const rank = (key: string) => {
		const index = KEY_ORDER.indexOf(key);
		return index === -1 ? KEY_ORDER.length : index;
	};
	const result: ProjectEntry = {};
	for (const [key, value] of Object.entries(project)) {
		result[key] = key in updates ? updates[key] : value;
	}
	const newKeys = Object.keys(updates)
		.filter((key) => !(key in project))
		.sort((a, b) => rank(a) - rank(b));
	for (const key of newKeys) result[key] = updates[key];
	return result;
}

async function syncProject(
	project: ProjectEntry,
	fullName: string,
	forceDescription: boolean
): Promise<SyncResult> {
	const repo = await fetchRepo(fullName);
	const readme = await fetchReadme(repo.full_name);

	const updates: ProjectEntry = {};
	const lines: [string, string][] = [];

	// repo
	updates.repo = repo.html_url;
	lines.push(['repo', status(project.repo, updates.repo)]);

	// live
	const homepage = repo.homepage?.trim();
	if (homepage) {
		updates.live = homepage;
		lines.push(['live', status(project.live, homepage)]);
	} else {
		lines.push([
			'live',
			project.live === undefined ? 'none (repo has no website)' : 'unchanged (repo has no website)'
		]);
	}

	// tags
	const topics = (repo.topics ?? []).map((topic) => topic.toLowerCase());
	if (topics.length > 0) {
		updates.tags = topics;
		lines.push(['tags', `${topics.join(', ')} (${status(project.tags, topics)})`]);
	} else {
		const current = Array.isArray(project.tags) ? project.tags : [];
		if (!Array.isArray(project.tags)) updates.tags = [];
		const shown = current.length > 0 ? current.join(', ') : 'none';
		lines.push(['tags', `${shown} (kept, repo has no topics)`]);
	}

	// title
	if (typeof project.title !== 'string' || project.title.trim() === '') {
		updates.title = readableTitle(repo.name);
		lines.push(['title', `added: ${updates.title}`]);
	} else {
		lines.push(['title', 'kept']);
	}

	// description
	let descriptionSource: DescriptionSource = 'kept';
	if (forceDescription || isPlaceholder(project.description)) {
		const fromReadme = readme ? descriptionFromReadme(readme) : '';
		const fromRepo = repo.description?.trim() ?? '';
		const description = fromReadme || fromRepo;
		descriptionSource = fromReadme ? 'readme' : fromRepo ? 'repo' : 'empty';

		if (description === '' && !isPlaceholder(project.description)) {
			descriptionSource = 'kept-nothing-found'; // never wipe a description written by hand
		} else {
			updates.description = description;
		}
	}
	const descriptionLabels: Record<DescriptionSource, string> = {
		kept: 'kept (written by hand)',
		readme: 'from README',
		repo: readme === undefined ? 'from repo description (no README)' : 'from repo description',
		empty: 'empty (nothing usable in README or repo description)',
		'kept-nothing-found': 'kept (nothing usable in README or repo description)'
	};
	lines.push(['description', descriptionLabels[descriptionSource]]);

	return { project: applyUpdates(project, updates), lines, descriptionSource };
}

// ---------------------------------------------------------------------------------------------
// Reading and writing projects.json
// ---------------------------------------------------------------------------------------------

async function readProjects(): Promise<{ text: string; projects: ProjectEntry[] }> {
	const text = await readFile(PROJECTS_FILE, 'utf8');
	const data: unknown = JSON.parse(text);
	if (!Array.isArray(data)) throw new StopError(`${PROJECTS_FILE_LABEL} must hold an array.`);
	for (const entry of data) {
		if (typeof entry !== 'object' || entry === null || typeof entry.id !== 'string') {
			throw new StopError(`Every entry in ${PROJECTS_FILE_LABEL} needs a string "id".`);
		}
	}
	return { text, projects: data as ProjectEntry[] };
}

/**
 * Serializes JSON the way Prettier prints it with this repo's config: objects expanded,
 * arrays of plain values on one line when they fit, tabs, and a trailing newline.
 */
function toJson(value: Json): string {
	return `${print(value, 0, 0, 0)}\n`;
}

function print(value: Json, depth: number, column: number, suffix: number): string {
	if (value === null || typeof value !== 'object') return JSON.stringify(value);

	const indent = '\t'.repeat(depth + 1);
	const closing = '\t'.repeat(depth);
	const innerColumn = (depth + 1) * TAB_WIDTH;

	if (Array.isArray(value)) {
		if (value.length === 0) return '[]';
		const plain = value.every((item) => item === null || typeof item !== 'object');
		if (plain) {
			const inline = `[${value.map((item) => JSON.stringify(item)).join(', ')}]`;
			if (column + inline.length + suffix <= PRINT_WIDTH) return inline;
		}
		const items = value.map(
			(item, index) =>
				indent + print(item, depth + 1, innerColumn, index < value.length - 1 ? 1 : 0)
		);
		return `[\n${items.join(',\n')}\n${closing}]`;
	}

	const entries = Object.entries(value);
	if (entries.length === 0) return '{}';
	const items = entries.map(([key, item], index) => {
		const prefix = `${JSON.stringify(key)}: `;
		const itemSuffix = index < entries.length - 1 ? 1 : 0;
		return indent + prefix + print(item, depth + 1, innerColumn + prefix.length, itemSuffix);
	});
	return `{\n${items.join(',\n')}\n${closing}}`;
}

// ---------------------------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------------------------

function printRateLimit(): void {
	if (!rateLimit) return;
	const note = token ? '' : ' (no GITHUB_TOKEN; add one to .env for 5000 per hour)';
	console.log(`Rate limit: ${rateLimit.remaining} of ${rateLimit.limit} calls left${note}.`);
}

const RATE_LIMIT_MESSAGE = token
	? 'GitHub rate limit reached. Wait until it resets, then run the script again.'
	: 'GitHub rate limit reached (60 calls per hour without a token). Add GITHUB_TOKEN to .env and run the script again.';

async function sync(dryRun: boolean, forceDescription: boolean): Promise<boolean> {
	const { text, projects } = await readProjects();
	const linked = projects.filter((project) => project.github !== undefined);

	if (linked.length === 0) {
		console.log(`No project in ${PROJECTS_FILE_LABEL} has a "github" field; nothing to sync.`);
		console.log('Add one, e.g. { "id": "squad-page", "github": "vsheo/squad-page" }.');
		return true;
	}

	const idWidth = Math.max(...linked.map((project) => String(project.id).length));
	const result = [...projects];
	let failed = false;
	let readmeUsed = false;
	let stopped = false;

	for (const [index, project] of projects.entries()) {
		if (project.github === undefined) continue;

		const github = typeof project.github === 'string' ? project.github.trim() : '';
		console.log(`${String(project.id).padEnd(idWidth)}  ← ${github || String(project.github)}`);

		if (stopped) {
			console.log(`  ${'skipped'.padEnd(12)} rate limit reached\n`);
			continue;
		}
		if (!/^[\w.-]+\/[\w.-]+$/.test(github)) {
			console.log(`  ${'error'.padEnd(12)} "github" must be 'owner/name'\n`);
			failed = true;
			continue;
		}

		try {
			const synced = await syncProject(project, github, forceDescription);
			result[index] = synced.project;
			if (synced.descriptionSource === 'readme') readmeUsed = true;
			for (const [field, message] of synced.lines) console.log(`  ${field.padEnd(12)} ${message}`);
		} catch (error) {
			failed = true;
			if (error instanceof RateLimitError) {
				stopped = true;
				console.log(`  ${'error'.padEnd(12)} rate limit reached`);
			} else if (error instanceof StopError) {
				throw error;
			} else {
				const message = error instanceof Error ? error.message : String(error);
				console.log(`  ${'error'.padEnd(12)} ${message}; skipped`);
			}
		}
		console.log('');
	}

	if (stopped) console.log(`${RATE_LIMIT_MESSAGE}\n`);

	const output = toJson(result as Json);
	if (dryRun) {
		console.log(`Dry run: ${PROJECTS_FILE_LABEL} not written.`);
	} else if (output === text) {
		console.log(`${PROJECTS_FILE_LABEL} is up to date; nothing written.`);
	} else {
		await writeFile(PROJECTS_FILE, output, 'utf8');
		console.log(`Wrote ${PROJECTS_FILE_LABEL}. Review the changes with git diff.`);
	}
	printRateLimit();

	const missing = result
		.map((project) => ({
			id: String(project.id),
			fields: HAND_WRITTEN.filter((field) => isPlaceholder(project[field]))
		}))
		.filter((entry) => entry.fields.length > 0);
	if (missing.length > 0) {
		const width = Math.max(...missing.map((entry) => entry.id.length));
		console.log('\nStill missing (fill in by hand):');
		for (const entry of missing)
			console.log(`  ${entry.id.padEnd(width)}  ${entry.fields.join(', ')}`);
	}

	if (readmeUsed) {
		console.log('\nCheck descriptions from READMEs: they may describe a template or be in Dutch.');
	}
	return !failed;
}

async function list(user: string): Promise<boolean> {
	const { projects } = await readProjects();
	const linked = new Set<string>();
	for (const project of projects) {
		if (typeof project.github === 'string') linked.add(project.github.trim().toLowerCase());
		if (typeof project.repo === 'string') {
			const match = project.repo.match(/github\.com\/([^/]+\/[^/#?]+)/i);
			if (match) linked.add(match[1].replace(/\.git$/, '').toLowerCase());
		}
	}

	const repos = await fetchUserRepos(user);
	const unlinked = repos.filter((repo) => !linked.has(repo.full_name.toLowerCase()));

	console.log(
		`Repos of ${user} that no project links to (${unlinked.length} of ${repos.length}):\n`
	);
	const width = Math.max(0, ...unlinked.map((repo) => repo.full_name.length));
	for (const repo of unlinked) {
		const pushed = repo.pushed_at ? repo.pushed_at.slice(0, 10) : 'never     ';
		const marks = [repo.fork && 'fork', repo.archived && 'archived'].filter(Boolean).join(', ');
		console.log(`  ${repo.full_name.padEnd(width)}  ${pushed}  ${marks}`.trimEnd());
	}
	if (unlinked.length > 0) {
		console.log(
			'\nTo add one: { "id": "<slug>", "github": "<owner/name>" }, then npm run sync:projects.'
		);
	}
	console.log('');
	printRateLimit();
	return true;
}

const USAGE = `Usage:
  npm run sync:projects                          sync and write projects.json
  npm run sync:projects -- --dry-run             sync and report, but do not write
  npm run sync:projects -- --force-description   also replace descriptions written by hand
  npm run sync:projects -- --list <user>         list repos of <user> that no project links to`;

async function main(): Promise<boolean> {
	const args = process.argv.slice(2);
	let dryRun = false;
	let forceDescription = false;
	let listUser: string | undefined;

	for (let i = 0; i < args.length; i++) {
		const arg = args[i];
		if (arg === '--dry-run') dryRun = true;
		else if (arg === '--force-description') forceDescription = true;
		else if (arg === '--list') {
			listUser = args[++i];
			if (!listUser || listUser.startsWith('-'))
				throw new StopError(`--list needs a user.\n\n${USAGE}`);
		} else if (arg === '--help' || arg === '-h') {
			console.log(USAGE);
			return true;
		} else {
			throw new StopError(`Unknown option "${arg}".\n\n${USAGE}`);
		}
	}

	return listUser ? list(listUser) : sync(dryRun, forceDescription);
}

try {
	if (!(await main())) process.exitCode = 1;
} catch (error) {
	if (error instanceof RateLimitError) console.error(RATE_LIMIT_MESSAGE);
	else if (error instanceof StopError) console.error(error.message);
	else console.error(error instanceof Error ? (error.stack ?? error.message) : String(error));
	printRateLimit();
	process.exitCode = 1;
}
