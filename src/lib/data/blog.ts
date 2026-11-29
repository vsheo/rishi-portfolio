export interface Post {
	title: string;
	summary: string; // one sentence
	date: string; // ISO date, '2026-11-18'
	href: string; // URL of the post on the blog
}

// Placeholder until the blog site is live.
export const blogUrl = 'https://example.com';

// Placeholder posts from the mockup, newest first. Replaced by real data later.
export const posts: Post[] = [
	{
		title: 'Corner Shape Experiments',
		summary: 'Playing with the new CSS corner-shape property: squircles, notches and bevels.',
		date: '2026-11-18',
		href: `${blogUrl}/corner-shape-experiments`
	},
	{
		title: 'Custom Prettier Code Formatter',
		summary: 'Setting up my own Prettier config so every project is formatted the same way.',
		date: '2026-10-30',
		href: `${blogUrl}/custom-prettier-code-formatter`
	},
	{
		title: 'Generated Color Palette',
		summary: 'How I generate a whole color palette from one base color.',
		date: '2026-10-09',
		href: `${blogUrl}/generated-color-palette`
	}
];
