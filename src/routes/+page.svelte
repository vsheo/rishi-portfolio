<script lang="ts">
	import { About, Links, Projects } from '#lib';
</script>

<main id="main">
	<About />
	<Links />
	<Projects />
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
