export interface Project {
	title: string; // Profile card v3.0
	context: string; // meta line: 'fdnd year 2', 'client · Mediahuis'
	badge: string; // 'v3.0', or 'live' for a site without a version
	description: string; // one or two sentences
	tags: string[]; // without '#': ['sveltekit']
	live?: string; // URL of the live site
	repo?: string; // URL of the GitHub repo
	screenshot?: string; // image URL imported through Vite; no screenshot → placeholder
}
