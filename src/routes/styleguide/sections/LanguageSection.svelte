<script lang="ts">
	import List from '../List.svelte';
	import Swatch from '../Swatch.svelte';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();

	/** Example shares for the stacked bar, largest first. */
	const shares = [42, 24, 16, 11, 7];
</script>

<List label="Language ramp" layout="grid">
	{#each data.groups.lang.tokens as token (token.name)}
		<Swatch
			color="var({token.name})"
			name={token.name}
			detail={data.resolved.palette[token.name] ?? '…'}
		/>
	{/each}
</List>

<h3>in use</h3>
<div class="bar" aria-hidden="true">
	{#each data.groups.lang.tokens as token, i (token.name)}
		<span style:flex-grow={shares[i] ?? 1} style:background="var({token.name})"></span>
	{/each}
</div>

<style>
	.bar {
		display: flex;
		gap: 3px;
		height: var(--space-175);
		border-radius: var(--radius-full);
		overflow: hidden;
	}

	span {
		flex-basis: 0;
	}
</style>
