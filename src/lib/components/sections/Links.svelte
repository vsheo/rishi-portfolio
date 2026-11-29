<!--
	Social links: rows divided by lines on mobile, a grid of cards from 48rem.
	The data lives in src/lib/data/links.ts, shared with the footer.
-->
<script lang="ts">
	import { SectionTitle, socialLinks } from '#lib';
	import SocialLink from '#lib/components/parts/SocialLink.svelte';
</script>

<section id="links" class="links" aria-labelledby="links-title">
	<SectionTitle label="links" title="Find me online" id="links-title" size="h3" />
	<ul class="list" aria-labelledby="links-title">
		{#each socialLinks as link (link.href)}
			<li><SocialLink {link} /></li>
		{/each}
	</ul>
</section>

<style>
	.links {
		padding-block: var(--space-400) var(--space-800);
		border-block-start: 1px solid var(--color-border);

		@media (width >= 48rem) {
			padding-block-end: var(--space-1200);
		}
	}

	.list {
		margin-block-start: var(--space-400);
		padding: var(--space-0);
		list-style: none;

		li {
			border-block-start: 1px solid var(--color-border);
		}

		li:last-child {
			border-block-end: 1px solid var(--color-border);
		}

		@media (width >= 48rem) {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: var(--space-150);

			li,
			li:last-child {
				border-block: none;
			}
		}

		@media (width >= 64rem) {
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}
	}
</style>
