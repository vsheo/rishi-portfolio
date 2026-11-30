import data from './projects.json';

/** One project as written in projects.json. */
export interface ProjectData {
	id: string; // unique, usually the repo name: 'your-tribe-for-life-profile-card'
	github?: string; // URL of the GitHub repo, shown as the "GitHub repo" button
	title: string; // Profile card v3.0
	context: string; // for whom or why, never a tag: 'client · Triple / Hypersolid', 'personal'
	badge?: string; // 'v3.0', or 'live' for a site without a version
	description: string; // one or two sentences
	tags: string[]; // without '#'; FDND projects start with 'fdnd' and a 'sprint-N' tag
	live?: string; // URL of the live site
	screenshot?: string; // file name in src/lib/assets/screenshots/
	hidden?: boolean; // true keeps the project in the data but off the site
}

/** One project as the components use it: the screenshot is a resolved URL. */
export interface Project extends Omit<ProjectData, 'screenshot'> {
	screenshot?: string; // URL from Vite, or undefined → placeholder
}

// An annotated const instead of a cast: TypeScript checks the inferred JSON type against
// ProjectData, so a missing or misspelled field in projects.json fails `npm run check`.
const projectData: ProjectData[] = data;

// Screenshot file name → fingerprinted URL, keyed by the path relative to this file.
const screenshotUrls: Record<string, string> = import.meta.glob('../assets/screenshots/*', {
	eager: true,
	query: '?url',
	import: 'default'
});

function resolveScreenshot(project: ProjectData): string | undefined {
	if (!project.screenshot) return undefined;

	const url = screenshotUrls[`../assets/screenshots/${project.screenshot}`];
	if (!url && import.meta.env.DEV) {
		console.warn(
			`Project "${project.id}": screenshot "${project.screenshot}" not found in src/lib/assets/screenshots/.`
		);
	}
	return url;
}

const seenIds = new Set<string>();
for (const { id } of projectData) {
	if (seenIds.has(id)) throw new Error(`Duplicate project id "${id}" in projects.json.`);
	seenIds.add(id);
}

// Context checks while the data is filled in by hand: warn, never throw.
if (import.meta.env.DEV) {
	for (const { id, context, tags } of projectData) {
		if (context === '[context]') {
			console.warn(`Project "${id}": context is still the "[context]" placeholder.`);
			continue;
		}
		// Tags are slugs; 'sprint-7' also matches 'sprint 7'.
		const repeated = tags.filter((tag) =>
			new RegExp(`\\b${tag.replace(/-/g, '[- ]')}\\b`, 'i').test(context)
		);
		if (repeated.length > 0) {
			console.warn(`Project "${id}": context "${context}" repeats tag(s) ${repeated.join(', ')}.`);
		}
	}
}

/** The visible projects, in the order of projects.json. Hidden ones are left out here. */
export const projects: Project[] = projectData
	.filter((project) => !project.hidden)
	.map((project) => ({
		...project,
		screenshot: resolveScreenshot(project)
	}));

const projectsById = new Map(projects.map((project) => [project.id, project]));

/** The projects with these ids, in the order of `ids`. Throws on an unknown or hidden id. */
export function getProjects(ids: readonly string[]): Project[] {
	return ids.map((id) => {
		const project = projectsById.get(id);
		if (!project)
			throw new Error(`Unknown project id "${id}": it is not in projects.json or it is hidden.`);
		return project;
	});
}
