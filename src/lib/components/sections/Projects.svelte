<!--
	Projects: four featured cards. The data lives in src/lib/data/projects.json;
	this section picks the featured ones by id.
-->
<script lang="ts">
	import { Archive, ProjectCard, SectionTitle, getProjects, projects } from '#lib';

	// The four projects shown as cards, in this order. Every other project goes to the archive.
	const featuredIds = [
		'your-tribe-for-life-profile-card',
		'i-love-web',
		'proof-of-concept',
		'your-tribe-for-life-squad-page'
	] as const;

	const featured = getProjects(featuredIds);

	// Everything that is not featured, in the order of projects.json.
	const featuredSet = new Set<string>(featuredIds);
	const archive = projects.filter((project) => !featuredSet.has(project.id));

	if (import.meta.env.DEV && featuredIds.length !== 4) {
		console.warn(`Projects: featuredIds holds ${featuredIds.length} ids; the design expects 4.`);
	}

	const count = `${featured.length} featured · ${projects.length} total`;
</script>

<section id="projects" class="projects" aria-labelledby="projects-title">
	<SectionTitle label="projects" title="Selected work" id="projects-title" meta={count} />
	<ul class="featured">
		{#each featured as project (project.id)}
			<li><ProjectCard {project} /></li>
		{/each}
	</ul>
	<Archive projects={archive} />
</section>

<style>
	.projects {
		padding-block: var(--space-400) var(--space-800);
		border-block-start: 1px solid var(--color-border);

		@media (width >= 48rem) {
			padding-block-end: var(--space-1200);
		}
	}

	.featured {
		display: grid;
		gap: var(--space-300);
		margin-block-start: var(--space-500);
		padding: var(--space-0);
		list-style: none;

		@media (width >= 48rem) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
