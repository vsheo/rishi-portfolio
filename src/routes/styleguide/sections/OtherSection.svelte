<script lang="ts">
	import List from '../List.svelte';
	import MissingDemo from '../MissingDemo.svelte';
	import TokenRow from '../TokenRow.svelte';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();
</script>

<List label="Ungrouped tokens">
	{#each data.groups.other.tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value]}>
			<MissingDemo />
		</TokenRow>
	{/each}
</List>
