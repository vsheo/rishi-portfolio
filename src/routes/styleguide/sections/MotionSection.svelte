<script lang="ts">
	import List from '../List.svelte';
	import TokenRow from '../TokenRow.svelte';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();
</script>

<List label="Motion">
	{#each data.groups.motion.tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value]}>
			<div class="box mono">hover me</div>
		</TokenRow>
	{/each}
</List>

<p class="note">
	Under <code class="mono">prefers-reduced-motion: reduce</code> the box still changes, but does not animate.
</p>

<style>
	.box {
		--_background: var(--color-surface);
		--_shift: 0;

		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding-inline: var(--space-250);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-6);
		background: var(--_background);
		font-size: var(--font-size-small);
		transform: translateY(var(--_shift));
		transition:
			background-color var(--transition),
			transform var(--transition);
	}

	.box:hover {
		--_background: var(--color-accent-subtle);
		--_shift: calc(-1 * var(--space-050));
	}

	.note {
		color: var(--color-muted);
	}
</style>
