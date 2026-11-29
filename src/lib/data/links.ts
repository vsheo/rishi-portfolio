import type { IconName } from '#lib';

export interface SocialLink {
	name: string; // LinkedIn
	handle: string; // in/yourname
	href: string;
	icon: IconName;
	me?: boolean; // adds rel="me" (profile verification on Mastodon and Bluesky)
}

export const socialLinks: SocialLink[] = [
	{
		name: 'LinkedIn',
		handle: 'in/yourname',
		href: 'https://www.linkedin.com/in/yourname',
		icon: 'brand-linkedin'
	},
	{
		name: 'GitHub',
		handle: '@vsheo',
		href: 'https://github.com/vsheo',
		icon: 'brand-github'
	},
	{
		name: 'Bluesky',
		handle: '@yourname.bsky.social',
		href: 'https://bsky.app/profile/yourname.bsky.social',
		icon: 'brand-bluesky',
		me: true
	},
	{
		name: 'CodePen',
		handle: '@yourname',
		href: 'https://codepen.io/yourname',
		icon: 'brand-codepen'
	},
	{
		name: 'Mastodon',
		handle: '@you@mastodon.social',
		href: 'https://mastodon.social/@you',
		icon: 'brand-mastodon',
		me: true
	}
];

// Placeholder until the real address is known.
export const email = 'hello@yourname.dev';
