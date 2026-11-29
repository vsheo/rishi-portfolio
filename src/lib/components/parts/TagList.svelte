<!--
	Static tags: a labelled list, not interactive. An empty list renders nothing.
	The '#' comes from CSS with empty alt text, so screen readers read "sveltekit".
-->
<script lang="ts">
	interface Props {
		tags: string[];
	}

	let { tags }: Props = $props();
</script>

{#if tags.length > 0}
	<ul class="tags" aria-label="Tags">
		{#each tags as tag (tag)}
			<li>{tag}</li>
		{/each}
	</ul>
{/if}

<style>
	/*
		Knobs, set by the parent and inherited. They are read with a fallback and
		never declared here, so the parent's value wins.

		knob                default                               used on
		--_tag-background   --color-surface                       li
		--_tag-padding      --space-025 --space-100               li
	*/

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-100);
		padding: 0;
		list-style: none;
	}

	li {
		padding: var(--_tag-padding, var(--space-025) var(--space-100));
		border-radius: var(--radius-4);
		background: var(--_tag-background, var(--color-surface));
		color: var(--color-accent);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);

		&::before {
			content: '#' / '';
		}
	}
</style>
