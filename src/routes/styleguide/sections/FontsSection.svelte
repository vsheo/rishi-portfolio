<script lang="ts">
	import List from '../List.svelte';
	import TokenRow from '../TokenRow.svelte';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();

	const sample = 'Sphinx of black quartz, judge my vow. 0123456789';
</script>

<h3>font faces</h3>
<List label="Font faces">
	{#each data.fonts as font (font.file)}
		<TokenRow name={font.family} details={[`weight ${font.weight}`, font.file]}>
			<p
				class="sample"
				style:font-family="'{font.family}'"
				style:font-weight={font.weight}
				style:font-style={font.style}
			>
				{sample}
			</p>
		</TokenRow>
	{/each}
</List>

<h3>family tokens</h3>
<List label="Font family tokens">
	{#each data.groups.fonts.tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value]}>
			<p class="sample" style:font-family="var({token.name})">{sample}</p>
		</TokenRow>
	{/each}
</List>

<style>
	.sample {
		font-size: var(--font-size-large);
	}
</style>
