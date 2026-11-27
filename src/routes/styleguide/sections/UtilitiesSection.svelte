<script lang="ts">
	import List from '../List.svelte';
	import MissingDemo from '../MissingDemo.svelte';
	import TokenRow from '../TokenRow.svelte';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();

	const label = 'Live site';
	const hidden = ': Profile card v3.0';
</script>

<List label="Utility classes">
	{#each data.utilities as name (name)}
		<TokenRow name=".{name}">
			{#if name === 'mono'}
				<p class="mono">~/styleguide · space mono · 2026-11-27</p>
			{:else if name === 'visually-hidden'}
				<div class="stack">
					<div>
						<button type="button" class="demo-button">
							{label}<span class="visually-hidden">{hidden}</span>
						</button>
					</div>
					<p class="note">Accessible name: “{label}{hidden}”</p>
				</div>
			{:else if name === 'skip-link'}
				<p class="note">Press Tab from the top of the page to see it.</p>
			{:else}
				<MissingDemo text="no demo yet: add a demo" />
			{/if}
		</TokenRow>
	{/each}
</List>

<style>
	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--space-100);
	}

	.demo-button {
		min-height: 44px;
		padding-inline: var(--space-250);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-6);
		background: var(--color-card);
		font-family: var(--font-mono);
		font-size: var(--font-size-button);
		line-height: var(--line-height-button);
		cursor: pointer;
	}

	.note {
		color: var(--color-muted);
	}
</style>
