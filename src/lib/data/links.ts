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
		handle: 'Viresh Sheoratan',
		href: 'https://www.linkedin.com/in/viresh-sheoratan-2a4979372/',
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
		handle: '@vsheo.bsky.social',
		href: 'https://bsky.app/profile/vsheo.bsky.social',
		icon: 'brand-bluesky',
		me: true
	},
	{
		name: 'CodePen',
		handle: '@vrsh',
		href: 'https://codepen.io/vrsh',
		icon: 'brand-codepen'
	},
	{
		name: 'Mastodon',
		handle: '@vrsh@mastodon.social',
		href: 'https://mastodon.social/@vrsh',
		icon: 'brand-mastodon',
		me: true
	}
];

// Placeholder until the real address is known.
export const email = 'vireshsheoratan@gmail.com';
