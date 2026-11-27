<!-- What base.css gives every page without a class. New base styles need a demo here by hand. -->
<script lang="ts">
	import type { StyleguideData } from '../resolve';

	/** Same props as the other sections; base styles need no data. */
	interface Props {
		data: StyleguideData;
	}

	let { data: _data }: Props = $props();
</script>

<h3>headings</h3>
<!-- Demo headings only show the styles; hidden from the outline so they are not real sections. -->
<div class="headings" aria-hidden="true">
	<h1>Display heading</h1>
	<h2>Section heading</h2>
	<h3>Card heading</h3>
</div>

<h3>paragraph and link</h3>
<p class="text">
	Running text in the body font, with <a href="https://svelte.dev/docs/kit">
		a link to the SvelteKit docs
	</a> to check the underline and hover.
</p>
<p class="note">Tab to the link to see the focus ring.</p>

<h3>button without a class</h3>
<div>
	<button type="button">A plain button</button>
</div>
<p class="note">
	The reset gives it the inherited font and color; everything else is the browser's.
</p>

<style>
	.headings {
		display: flex;
		flex-direction: column;
		gap: var(--space-200);
	}

	.headings h3 {
		color: var(--color-text);
	}

	.text {
		max-width: 34em;
	}

	.note {
		color: var(--color-muted);
	}
</style>
