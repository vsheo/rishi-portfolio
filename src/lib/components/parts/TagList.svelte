<!--
	Static tags: a labelled list, not interactive. An empty list renders nothing.
	With `limit`, only the first tags are shown; the rest are left out on purpose.
	The '#' comes from CSS with empty alt text, so screen readers read "sveltekit".
-->
<script lang="ts">
	interface Props {
		tags: string[];
		limit?: number; // show only the first `limit` tags; default: all
	}

	let { tags, limit }: Props = $props();

	const shown = $derived(tags.slice(0, limit));
</script>

{#if shown.length > 0}
	<ul class="tags" aria-label="Tags">
		{#each shown as tag (tag)}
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
		--_tags-direction   row                                   .tags (flex-direction)
	*/

	.tags {
		display: flex;
		flex-direction: var(--_tags-direction, row);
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
		white-space: nowrap; /* a tag is a single token */

		&::before {
			content: '#' / '';
		}
	}
</style>
