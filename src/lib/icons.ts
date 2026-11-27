// Tabler Icons (outline, 24 × 24). Each icon is a list of path `d` values.
// The invisible `M0 0h24v24H0z` bounding-box path is left out.
export const icons = {
	'arrow-down': ['M12 5l0 14', 'M18 13l-6 6', 'M6 13l6 6'],
	'arrow-right': ['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6'],
	'arrow-up-right': ['M17 7l-10 10', 'M8 7l9 0l0 9'],
	'brand-github': [
		'M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5'
	]
} as const satisfies Record<string, readonly string[]>;

export type IconName = keyof typeof icons;
