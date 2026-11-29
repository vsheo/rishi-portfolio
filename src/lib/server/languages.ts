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

function request(repo: string, token: string | undefined): Promise<Response> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28'
	};
	if (token) headers.Authorization = `Bearer ${token}`;
	return fetch(`https://api.github.com/repos/${repo}/languages`, { headers });
}

/** Bytes per language for one repo, or null when the repo no longer exists. */
async function fetchRepo(repo: string, token: string | undefined): Promise<LanguageBytes | null> {
	let response: Response;
	try {
		response = await request(repo, token);
		// Some organisations block fine-grained tokens; the public API may still answer.
		if (response.status === 403 && token) {
			console.warn(`Languages: ${repo} refused the token (403), retrying without it.`);
			response = await request(repo, undefined);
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
	const token = GITHUB_TOKEN;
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
