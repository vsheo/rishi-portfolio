<script lang="ts">
	import List from '../List.svelte';
	import Swatch from '../Swatch.svelte';
	import type { Token } from '../parse-css';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();

	/** Palette tokens per family: --white, --sage-*, --forest-*. */
	const families = $derived.by(() => {
		const map = new Map<string, Token[]>();
		for (const token of data.groups.palette.tokens) {
			const family = token.name.slice(2).split('-')[0];
			map.set(family, [...(map.get(family) ?? []), token]);
		}
		return [...map];
	});
</script>

{#each families as [family, tokens] (family)}
	<h3>{family}</h3>
	<List label="{family} palette" layout="grid">
		{#each tokens as token (token.name)}
			<Swatch
				color="var({token.name})"
				name={token.name}
				detail={data.resolved.values[token.name] ?? token.value}
			/>
		{/each}
	</List>
{/each}
