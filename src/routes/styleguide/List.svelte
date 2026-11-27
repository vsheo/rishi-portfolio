<!-- A plain list of swatches (grid) or token rows (rows). -->
<script>
	/** @type {{ label: string, layout?: 'grid' | 'rows', children: import('svelte').Snippet }} */
	let { label, layout = 'rows', children } = $props();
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
