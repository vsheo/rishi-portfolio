<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		children: Snippet;
	}

	let { id, title, children }: Props = $props();
</script>

<section {id} aria-labelledby="{id}-title">
	<h2 id="{id}-title">{title}</h2>
	{@render children()}
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: var(--space-300);
		padding-block: var(--space-600);
		border-block-start: 1px solid var(--color-border);
		/* --_nav-height is set by the page, so a heading never lands under the sticky nav */
		scroll-margin-block-start: var(--_nav-height, 0px);
	}

	section :global(h3) {
		color: var(--color-muted);
	}
</style>
