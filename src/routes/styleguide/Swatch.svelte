<script lang="ts">
	interface Props {
		color: string;
		name: string;
		detail?: string;
	}

	let { color, name, detail = '' }: Props = $props();
</script>

<li class="swatch" style:--_swatch={color}>
	<span class="chip" aria-hidden="true"></span>
	<span class="mono">{name}</span>
	{#if detail}
		<span class="mono detail">{detail}</span>
	{/if}
</li>

<style>
	.swatch {
		display: flex;
		flex-direction: column;
		gap: var(--space-050);
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);
	}

	.chip {
		aspect-ratio: 16 / 10;
		margin-block-end: var(--space-050);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-6);
		background: var(--_swatch);
	}

	.detail {
		color: var(--color-muted);
	}
</style>
