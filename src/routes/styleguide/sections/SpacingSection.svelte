<script lang="ts">
	import List from '../List.svelte';
	import TokenRow from '../TokenRow.svelte';
	import type { Token } from '../parse-css';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();

	const base = $derived(data.groups.spacing.tokens.filter((t) => !t.name.startsWith('--space-')));
	const scale = $derived(data.groups.spacing.tokens.filter((t) => t.name.startsWith('--space-')));
</script>

{#snippet rows(tokens: Token[])}
	{#each tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value, data.resolved.px[token.name] ?? '…']}>
			<span class="bar" style:--_size="var({token.name})"></span>
		</TokenRow>
	{/each}
{/snippet}

<h3>base unit</h3>
<List label="Base unit">{@render rows(base)}</List>

<h3>scale</h3>
<List label="Spacing scale">{@render rows(scale)}</List>

<style>
	.bar {
		display: block;
		width: var(--_size);
		max-width: 100%;
		height: var(--space-200);
		border-radius: var(--radius-4);
		background: var(--color-accent);
	}
</style>
