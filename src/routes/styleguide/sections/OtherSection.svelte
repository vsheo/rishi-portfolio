<script>
	import List from '../List.svelte';
	import MissingDemo from '../MissingDemo.svelte';
	import TokenRow from '../TokenRow.svelte';

	/** @type {{ data: import('../resolve.js').StyleguideData }} */
	let { data } = $props();
</script>

<List label="Ungrouped tokens">
	{#each data.groups.other.tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value]}>
			<MissingDemo />
		</TokenRow>
	{/each}
</List>
