<!--
	Styleguide: everything in src/lib/styles/, in the current theme. Development only (see +page.js).
	Tokens, @font-face rules and utility classes are read from the CSS files themselves; base
	styles are shown by hand in BaseSection.svelte.
-->
<script>
	import fontsCss from '#lib/styles/fonts.css?raw';
	import tokensCss from '#lib/styles/tokens.css?raw';
	import utilitiesCss from '#lib/styles/utilities.css?raw';
	import { parseClassNames, parseFontFaces, parseTokens } from './parse-css.js';
	import { resolveTokens } from './resolve.js';
	import Section from './Section.svelte';
	import StyleguideNav from './StyleguideNav.svelte';
	import BaseSection from './sections/BaseSection.svelte';
	import FontsSection from './sections/FontsSection.svelte';
	import LanguageSection from './sections/LanguageSection.svelte';
	import MotionSection from './sections/MotionSection.svelte';
	import OtherSection from './sections/OtherSection.svelte';
	import PaletteSection from './sections/PaletteSection.svelte';
	import RadiusSection from './sections/RadiusSection.svelte';
	import RolesSection from './sections/RolesSection.svelte';
	import SpacingSection from './sections/SpacingSection.svelte';
	import TypographySection from './sections/TypographySection.svelte';
	import UtilitiesSection from './sections/UtilitiesSection.svelte';

	const groups = parseTokens(tokensCss);
	const fonts = parseFontFaces(fontsCss);
	const utilities = parseClassNames(utilitiesCss);

	/**
	 * One entry per section; the nav is built from the same list.
	 * @type {{ id: string, title: string, component: import('svelte').Component<{ data: import('./resolve.js').StyleguideData }> }[]}
	 */
	const sections = [
		{ id: 'fonts', title: 'Fonts', component: FontsSection },
		{ id: 'palette', title: 'Palette', component: PaletteSection },
		{ id: 'roles', title: 'Roles', component: RolesSection },
		{ id: 'language-ramp', title: 'Language ramp', component: LanguageSection },
		{ id: 'spacing', title: 'Spacing', component: SpacingSection },
		{ id: 'radius', title: 'Radius', component: RadiusSection },
		{ id: 'typography', title: 'Typography', component: TypographySection },
		{ id: 'motion', title: 'Motion', component: MotionSection },
		{ id: 'base-styles', title: 'Base styles', component: BaseSection },
		{ id: 'utilities', title: 'Utilities', component: UtilitiesSection },
		...(groups.other.tokens.length
			? [{ id: 'other', title: 'Other', component: OtherSection }]
			: [])
	];

	/** @type {import('./resolve.js').Resolved} */
	let resolved = $state({ values: {}, palette: {}, px: {} });

	const data = $derived({ groups, fonts, utilities, resolved });

	let navHeight = $state(0);

	/** @type {HTMLElement | undefined} */
	let probe = $state();

	$effect(() => {
		if (!probe) return;
		const root = document.documentElement;
		const element = probe;
		const update = () => (resolved = resolveTokens(groups, root, element));

		update();

		const media = matchMedia('(prefers-color-scheme: dark)');
		media.addEventListener('change', update);
		window.addEventListener('resize', update);
		const observer = new MutationObserver(update);
		observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

		return () => {
			media.removeEventListener('change', update);
			window.removeEventListener('resize', update);
			observer.disconnect();
		};
	});
</script>

<svelte:head>
	<title>Styleguide</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<StyleguideNav {sections} bind:height={navHeight} />

<main id="main" style:--_nav-height="{navHeight}px">
	<h1>Styleguide</h1>

	{#each sections as section (section.id)}
		<Section id={section.id} title={section.title}>
			<section.component {data} />
		</Section>
	{/each}
</main>

<!-- Measures tokens that compute to text (calc, clamp) as px. -->
<div class="probe" bind:this={probe} aria-hidden="true"></div>

<style>
	main {
		display: flex;
		flex-direction: column;
		padding-block: var(--space-600) var(--space-1200);
		padding-inline: var(--space-250);
	}

	h1 {
		margin-block-end: var(--space-600);
	}

	.probe {
		position: absolute;
		inset-block-start: 0;
		inset-inline-start: 0;
		visibility: hidden;
		pointer-events: none;
	}

	@media (width >= 48rem) {
		main {
			padding-inline: var(--space-600);
		}
	}
</style>
