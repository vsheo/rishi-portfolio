<!--
	Opening block of a section: Mono label, heading and an optional meta line.
	`level` sets the heading element, `size` sets how it looks; they can differ.
-->
<script lang="ts">
	interface Props {
		/** Shown with `~/` in front: 'projects' renders "~/projects". */
		label: string;
		title: string;
		/** Id of the heading, for aria-labelledby on the section. */
		id: string;
		level?: 1 | 2;
		size?: 'h1' | 'h2' | 'h3';
		meta?: string;
	}

	let { label, title, id, level = 2, size, meta }: Props = $props();

	const sizeClass = $derived(size ?? `h${level}`);
</script>

<div class="section-title">
	<p class="label">~/{label}</p>
	<svelte:element this={`h${level}`} {id} class="title size-{sizeClass}">{title}</svelte:element>
	{#if meta}<p class="meta">{meta}</p>{/if}
</div>

<style>
	/*
		Knobs, set by the parent section and inherited. They are read with a
		fallback and never declared here, so the parent's value wins.

		knob                  default                used on
		--_label-color        --color-accent         .label
		--_label-size         --font-size-small      .label
		--_title-color        inherit                .title
		--_title-gap          --space-100            label → title
		--_meta-color         --color-muted          .meta
		--_meta-size          --font-size-secondary  .meta
		--_meta-line-height   --line-height-label    .meta
		--_meta-gap           --space-200            title → meta
	*/

	.section-title {
		display: grid;
	}

	.label {
		color: var(--_label-color, var(--color-accent));
		font-family: var(--font-mono);
		font-size: var(--_label-size, var(--font-size-small));
		line-height: var(--line-height-label);
	}

	.title {
		margin-block-start: var(--_title-gap, var(--space-100));
		color: var(--_title-color, inherit);
	}

	.size-h1 {
		font-size: var(--font-size-h1);
		line-height: var(--line-height-h1);
		letter-spacing: var(--letter-spacing-h1);
	}

	.size-h2 {
		font-size: var(--font-size-h2);
		line-height: var(--line-height-h2);
		letter-spacing: var(--letter-spacing-h2);
	}

	.size-h3 {
		font-size: var(--font-size-h3);
		line-height: var(--line-height-h3);
		letter-spacing: var(--letter-spacing-h3);
	}

	.meta {
		margin-block-start: var(--_meta-gap, var(--space-200));
		color: var(--_meta-color, var(--color-muted));
		font-family: var(--font-mono);
		font-size: var(--_meta-size, var(--font-size-secondary));
		line-height: var(--_meta-line-height, var(--line-height-label));
	}
</style>
