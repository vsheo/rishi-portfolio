<!-- A plain list of swatches (grid) or token rows (rows). -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		layout?: 'grid' | 'rows';
		children: Snippet;
	}

	let { label, layout = 'rows', children }: Props = $props();
</script>

<ul class={layout} aria-label={label}>
	{@render children()}
</ul>

<style>
	ul {
		list-style: none;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
		gap: var(--space-200);
	}

	.rows {
		display: flex;
		flex-direction: column;
	}
</style>
