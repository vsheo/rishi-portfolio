<script lang="ts">
	import { About, Links, ProjectCard, type Project } from '#lib';

	// TEMP preview of ProjectCard; remove when the Projects section is built.
	const previewProjects: Project[] = [
		{
			title: 'Profile card v3.0',
			context: 'fdnd year 2',
			badge: 'v3.0',
			description:
				'This was my first project in SvelteKit. Here I learned what the different files in the routes folder do and how I can create and export components.',
			tags: ['sveltekit'],
			live: 'https://example.com/profile-card',
			repo: 'https://example.com/profile-card-repo'
		},
		{
			title: 'I Love Web',
			context: 'personal · learning journal',
			badge: 'live',
			description: 'Where I keep track of my progress and write my blogs.',
			tags: ['11ty'],
			repo: 'https://example.com/i-love-web-repo'
		}
	];
</script>

<main id="main">
	<About />
	<Links />

	<!-- TEMP preview of ProjectCard -->
	<ul class="preview-cards">
		{#each previewProjects as project (project.title)}
			<li><ProjectCard {project} /></li>
		{/each}
	</ul>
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

	/* TEMP preview of ProjectCard */
	.preview-cards {
		display: grid;
		gap: var(--space-300);
		padding-block: var(--space-800);
		list-style: none;

		@media (width >= 48rem) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
