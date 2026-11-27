<script>
	import List from '../List.svelte';

	/** @type {{ data: import('../resolve.js').StyleguideData }} */
	let { data } = $props();
</script>

<List label="Radius" layout="grid">
	{#each data.groups.radius.tokens as token (token.name)}
		<li class="item">
			<span class="box" style:--_radius="var({token.name})" aria-hidden="true"></span>
			<span class="mono">{token.name}</span>
			<span class="mono value">{token.value}</span>
		</li>
	{/each}
</List>

<style>
	.item {
		display: flex;
		flex-direction: column;
		gap: var(--space-050);
		font-size: var(--font-size-tag);
		line-height: var(--line-height-tag);
	}

	.box {
		width: var(--space-1200);
		aspect-ratio: 1;
		margin-block-end: var(--space-050);
		border: 1px solid var(--color-muted);
		border-radius: var(--_radius);
		background: var(--color-surface);
	}

	.value {
		color: var(--color-muted);
	}
</style>
