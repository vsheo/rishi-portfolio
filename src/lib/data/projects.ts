import data from './projects.json';

/** One project as written in projects.json. */
export interface ProjectData {
	id: string; // unique; the repo name for projects from GitHub: 'your-tribe-for-life-profile-card'
	github?: string; // 'owner/name', e.g. 'vsheo/profile-card'; the sync script fills this project from that repo
	title: string; // Profile card v3.0
	context?: string; // meta line: 'fdnd year 2', 'client · Mediahuis'
	badge?: string; // 'v3.0', or 'live' for a site without a version
	description: string; // one or two sentences
	tags: string[]; // without '#': ['sveltekit']
	live?: string; // URL of the live site
	repo?: string; // URL of the GitHub repo
	screenshot?: string; // file name in src/lib/assets/screenshots/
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

/** All projects, in the order of projects.json. */
export const projects: Project[] = projectData.map((project) => ({
	...project,
	screenshot: resolveScreenshot(project)
}));

const projectsById = new Map(projects.map((project) => [project.id, project]));

/** The projects with these ids, in the order of `ids`. Throws on an unknown id. */
export function getProjects(ids: readonly string[]): Project[] {
	return ids.map((id) => {
		const project = projectsById.get(id);
		if (!project) throw new Error(`Unknown project id "${id}": it is not in projects.json.`);
		return project;
	});
}
