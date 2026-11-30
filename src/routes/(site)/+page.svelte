<script lang="ts">
	import { About, Languages, Links, Projects, Writing, posts } from '#lib';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<main id="main">
	<About />
	<Links />
	<Projects />
	<Languages stats={data.languages} />
	<Writing {posts} />
</main>

<style>
	main {
		max-width: 1120px; /* same value as the header's .inner */
		margin-inline: auto;
		padding-inline: var(--space-250);

		@media (width >= 48rem) {
			padding-inline: var(--space-500);
		}
	}
</style>
