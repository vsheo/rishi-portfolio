<script lang="ts">
	import { Icon } from '#lib';
	import ThemeSwitcher from './ThemeSwitcher.svelte';

	interface Props {
		sections: { id: string; title: string }[];
		height?: number;
	}

	let { sections, height = $bindable(0) }: Props = $props();
</script>

<nav aria-label="Styleguide" bind:clientHeight={height}>
	<!-- outside the scrolling list, so it stays visible on narrow screens -->
	<a class="home" href="/"><Icon name="arrow-left" /> home</a>
	<ul>
		{#each sections as section (section.id)}
			<li><a href="#{section.id}">{section.title.toLowerCase()}</a></li>
		{/each}
	</ul>
	<ThemeSwitcher />
</nav>

<style>
	nav {
		position: sticky;
		inset-block-start: 0;
		z-index: 10;
		display: flex;
		gap: var(--space-200);
		align-items: center;
		padding-block: var(--space-050);
		padding-inline: var(--space-250);
		border-block-end: 1px solid var(--color-border);
		background: var(--color-bg);
	}

	ul {
		display: flex;
		flex: 1;
		min-width: 0;
		/* room for the focus ring inside the scrolling row */
		padding: var(--space-075);
		margin: calc(-1 * var(--space-075));
		overflow-x: auto;
		list-style: none;
		scrollbar-width: none;
	}

	li {
		flex: none;
	}

	a {
		--_color: var(--color-text);

		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding-inline: var(--space-100);
		color: var(--_color);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-button);
		text-decoration-line: none;
	}

	a:hover {
		--_color: var(--color-accent);

		text-decoration-line: underline;
	}

	.home {
		flex: none;
		gap: var(--space-050);
		padding-inline-end: var(--space-150);
		border-inline-end: 1px solid var(--color-border);
	}

	@media (width >= 48rem) {
		ul {
			flex-wrap: wrap;
			overflow-x: visible;
		}
	}
</style>
