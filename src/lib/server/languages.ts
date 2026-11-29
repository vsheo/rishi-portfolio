import { dev } from '$app/env';
import { GITHUB_TOKEN } from '$app/env/private';
import { projects, type LanguageShare, type LanguageStats } from '#lib';

// Languages left out of the stats. Extend this list to hide more (for example 'Makefile').
const excluded = ['Shell', 'Dockerfile'];

const topCount = 4;

type LanguageBytes = Record<string, number>;

const round = (value: number): number => Math.round(value * 10) / 10;

/** 'owner/name' from the first two path segments of every project's GitHub URL, without duplicates. */
function getRepos(): string[] {
	const repos = new Set<string>();
	for (const { id, github } of projects) {
		if (!github) continue;
		const [owner, name] = new URL(github).pathname.split('/').filter(Boolean);
		if (!owner || !name) {
			console.warn(`Languages: project "${id}" has no owner/name in its GitHub URL.`);
			continue;
		}
		repos.add(`${owner}/${name}`);
	}
	return [...repos];
}

function request(path: string, token: string | undefined): Promise<Response> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28'
	};
	if (token) headers.Authorization = `Bearer ${token}`;
	console.log(`REQ ${path} token=${token ? 'yes' : 'no'}`);
	return fetch(`https://api.github.com${path}`, { headers });
}

/**
 * The token when GitHub accepts it, undefined when it was rejected (401). /rate_limit does not
 * count against the limit, so one check here saves a failed request per repo.
 */
async function checkToken(token: string | undefined): Promise<string | undefined> {
	if (!token) return undefined;
	try {
		const response = await request('/rate_limit', token);
		if (response.status !== 401) return token;
	} catch {
		return token; // network trouble: let the repo requests report it
	}
	console.warn(
		'Languages: GITHUB_TOKEN was rejected (401: expired or invalid). Falling back to the public API (60 requests an hour). Replace the token in .env and on Netlify.'
	);
	return undefined;
}

/** Bytes per language for one repo, or null when the repo no longer exists. */
async function fetchRepo(repo: string, token: string | undefined): Promise<LanguageBytes | null> {
	let response: Response;
	try {
		const path = `/repos/${repo}/languages`;
		response = await request(path, token);
		// Some organisations block fine-grained tokens; the public API may still answer.
		if (response.status === 403 && token) {
			console.warn(`Languages: ${repo} refused the token (403), retrying without it.`);
			response = await request(path, undefined);
		}
		// The token was revoked after checkToken() accepted it.
		if (response.status === 401 && token) {
			console.warn(`Languages: ${repo} rejected the token (401), retrying without it.`);
			response = await request(path, undefined);
		}
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		throw new Error(`Languages: request for ${repo} failed: ${reason}`);
	}

	if (response.status === 404) {
		console.warn(`Languages: ${repo} not found (404), skipped.`);
		return null;
	}
	if (!response.ok) {
		const body = await response.text().catch(() => '');
		const detail = body ? `: ${body.slice(0, 200)}` : '';
		throw new Error(`Languages: ${repo} returned ${response.status}${detail}`);
	}
	return (await response.json()) as LanguageBytes;
}

async function fetchStats(): Promise<LanguageStats> {
	const token = await checkToken(GITHUB_TOKEN);
	const repos = getRepos();
	const results = await Promise.all(repos.map((repo) => fetchRepo(repo, token)));

	const totals = new Map<string, number>();
	let repoCount = 0;
	for (const languages of results) {
		if (!languages) continue;
		repoCount++;
		for (const [name, bytes] of Object.entries(languages)) {
			if (excluded.includes(name)) continue;
			totals.set(name, (totals.get(name) ?? 0) + bytes);
		}
	}

	const total = [...totals.values()].reduce((sum, bytes) => sum + bytes, 0);
	if (total === 0) throw new Error('Languages: no language data in any repo.');

	const shares: LanguageShare[] = [...totals]
		.sort(([, a], [, b]) => b - a)
		.map(([name, bytes]) => ({ name, percent: round((bytes / total) * 100) }));

	const top = shares.slice(0, topCount);
	const topSum = top.reduce((sum, share) => sum + share.percent, 0);

	return {
		top,
		other: { name: 'Other', percent: round(100 - topSum) },
		otherLanguages: shares.slice(topCount),
		updated: new Date().toISOString().slice(0, 10),
		repoCount
	};
}

let cached: Promise<LanguageStats | null> | undefined;

/**
 * Language stats over the GitHub repos linked from projects.json. Throws in a build, so a
 * failed fetch keeps the previous deploy online; returns null in development.
 */
export function getLanguageStats(): Promise<LanguageStats | null> {
	cached ??= fetchStats().catch((error: unknown) => {
		if (!dev) throw error;
		console.warn(error instanceof Error ? error.message : error);
		cached = undefined; // try again on the next load
		return null;
	});
	return cached;
}
