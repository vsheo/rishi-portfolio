<!-- Shared parts from src/lib/components/parts/, one demo per variant. -->
<script lang="ts">
	import SectionTitle from '#lib/components/parts/SectionTitle.svelte';
	import type { StyleguideData } from '../resolve';

	/** Same props as the other sections; parts need no data. */
	interface Props {
		data: StyleguideData;
	}

	let { data: _data }: Props = $props();
</script>

<h3>section title</h3>

<!-- Hidden from the outline so the styleguide keeps a single real h1. -->
<div aria-hidden="true">
	<SectionTitle
		label="about"
		title="Hi, I'm Your Name."
		id="parts-demo-about"
		level={1}
		meta="junior front-end developer"
	/>
</div>
<p class="note">level 1, size h1, with meta</p>

<SectionTitle
	label="projects"
	title="Selected work"
	id="parts-demo-projects"
	meta="4 featured · 15 total"
/>
<p class="note">level 2, size h2, with meta</p>

<SectionTitle label="links" title="Find me online" id="parts-demo-links" size="h3" />
<p class="note">level 2, size h3, no meta</p>

<div class="knobs">
	<SectionTitle label="writing" title="Recent posts" id="parts-demo-knobs" meta="3 posts · 2026" />
</div>
<p class="note">knobs overridden: --_label-color muted, --_meta-gap space-100</p>

<style>
	.knobs {
		--_label-color: var(--color-muted);
		--_meta-gap: var(--space-100);
	}

	.note {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);
	}
</style>
