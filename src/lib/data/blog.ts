export interface Post {
	title: string;
	summary: string; // one sentence
	date: string; // ISO date, '2026-11-18'
	href: string; // URL of the post on the blog
}

// The learning journal, until the blog site is live.
export const blogUrl = 'https://vsheo.github.io/i-love-web/';

// In the order shown on the page. The posts live on the learning journal until the blog site is live.
export const posts: Post[] = [
	{
		title: 'Generate a color palette with CSS',
		summary:
			'Lighter and darker variants of one color with relative color syntax, with a fallback for older browsers.',
		date: '2025-11-19',
		href: 'https://vsheo.github.io/i-love-web/CSS-color-generator/'
	},
	{
		title: 'Project Board Workflow',
		summary:
			'Setting up a GitHub Projects board with custom fields, issue templates and built-in workflows.',
		date: '2026-01-28',
		href: 'https://vsheo.github.io/i-love-web/Project-Board-Workflow/'
	},
	{
		title: 'SvelteKit Remote Functions',
		summary:
			'Server-side filtering with form-based remote functions, shared between a filter and a results component.',
		date: '2026-01-22',
		href: 'https://vsheo.github.io/i-love-web/Sveltekit-remote-functions/'
	}
];
