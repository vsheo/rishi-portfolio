<script lang="ts">
	import { dev } from '$app/env';

	interface Props {
		text?: string;
	}

	let { text = 'not grouped yet: add a demo' }: Props = $props();
</script>

<!-- a note for the author, not for visitors -->
{#if dev}
	<p class="missing mono">{text}</p>
{/if}

<style>
	.missing {
		justify-self: start;
		padding-block: var(--space-050);
		padding-inline: var(--space-150);
		border: 1px solid var(--color-accent);
		border-radius: var(--radius-4);
		background: var(--color-accent-subtle);
		color: var(--color-text);
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);
	}
</style>
