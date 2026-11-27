<!-- One row: token name and details on the left, a demo on the right (below on mobile). -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		name: string;
		details?: string[];
		children?: Snippet;
	}

	let { name, details = [], children }: Props = $props();
</script>

<li class="row">
	<div class="meta mono">
		<span class="name">{name}</span>
		{#each details as detail, i (i)}
			<span class="detail">{detail}</span>
		{/each}
	</div>
	{#if children}
		<div class="demo">
			{@render children()}
		</div>
	{/if}
</li>

<style>
	.row {
		display: grid;
		gap: var(--space-150);
		align-items: center;
		padding-block: var(--space-200);
		border-block-end: 1px solid var(--color-border);
	}

	.meta {
		display: flex;
		flex-direction: column;
		gap: var(--space-025);
		min-width: 0;
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);
		overflow-wrap: anywhere;
	}

	.detail {
		color: var(--color-muted);
	}

	.demo {
		min-width: 0;
	}

	@media (width >= 48rem) {
		.row {
			grid-template-columns: 18rem minmax(0, 1fr);
			gap: var(--space-400);
		}
	}
</style>
