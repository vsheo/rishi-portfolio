<!--
	Archive: every project that is not featured, as compact rows. The first rows are shown;
	a button reveals the rest. An empty archive renders nothing.
-->
<script lang="ts">
	import { Button, Icon, TagList, type Project } from '#lib';

	interface Props {
		projects: Project[];
	}

	let { projects }: Props = $props();

	// Rows shown before the list is expanded.
	const visibleCount = 3;

	const tagLimit = 3; // tags shown in a row; the JSON keeps all

	let expanded = $state(false);

	const count = $derived(`${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`);
</script>

{#if projects.length > 0}
	<section class="archive" aria-labelledby="archive-title">
		<div class="head">
			<h3 id="archive-title" class="heading">Archive</h3>
			<p class="count">{count}</p>
		</div>
		<ul id="archive-list" class="rows">
			{#each projects as project, i (project.id)}
				<li class="row" hidden={!expanded && i >= visibleCount}>
					<div class="main">
						<h4 class="title">{project.title}</h4>
						<p class="description">{project.description}</p>
					</div>
					<TagList tags={project.tags} limit={tagLimit} />
					{#if project.live || project.github}
						<ul class="links" aria-label="Links">
							{#if project.live}
								<li>
									<a href={project.live}>
										Live<span class="visually-hidden">: {project.title}</span>
										<Icon name="arrow-up-right" />
									</a>
								</li>
							{/if}
							{#if project.github}
								<li>
									<a href={project.github}>
										Repo<span class="visually-hidden">: {project.title}</span>
										<Icon name="arrow-up-right" />
									</a>
								</li>
							{/if}
						</ul>
					{/if}
				</li>
			{/each}
		</ul>
		{#if projects.length > visibleCount}
			<div class="toggle">
				<Button
					variant="hollow"
					label={expanded ? 'Show fewer' : `Show all ${projects.length} projects`}
					iconEnd={expanded ? 'chevron-up' : 'chevron-down'}
					aria-expanded={expanded}
					aria-controls="archive-list"
					onclick={() => (expanded = !expanded)}
				/>
			</div>
		{/if}
	</section>
{/if}

<style>
	.archive {
		margin-block-start: var(--space-800); /* cards → archive */
	}

	.head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: var(--space-150);
		padding-block-end: var(--space-200);
		border-block-end: 1px solid var(--color-text);
	}

	.heading {
		font-size: var(--font-size-large);
		line-height: var(--line-height-blog-title);
		font-weight: 500;
	}

	.count {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-tag);
	}

	.rows {
		padding: var(--space-0);
		list-style: none;

		/* The list defines the columns once; every row shares them through subgrid. */
		@media (width >= 48rem) {
			display: grid;
			grid-template-columns: minmax(0, 1fr) max-content max-content;
			column-gap: var(--space-400);
		}
	}

	.row {
		/* TagList knobs: plain accent text instead of pills. */
		--_tag-background: transparent;
		--_tag-padding: 0;

		display: flex;
		flex-direction: column;
		gap: var(--space-250); /* above the tags and above the links */
		/* Less at the end: the 44px link hit area already adds space below the link text. */
		padding-block: var(--space-400) var(--space-300);
		border-block-end: 1px solid var(--color-border);

		&[hidden] {
			display: none;
		}

		@media (width >= 48rem) {
			--_tags-direction: column;

			display: grid;
			grid-column: 1 / -1;
			grid-template-columns: subgrid;
			align-items: start;
			gap: var(--space-200); /* a gap on the subgrid replaces the list's column-gap */
			padding-block: var(--space-300);
		}
	}

	.main {
		display: grid;
		gap: var(--space-100);
	}

	.title {
		color: var(--color-text);
		font-family: var(--font-sans);
		font-size: var(--font-size-blog-title);
		line-height: var(--line-height-blog-title);
		font-weight: 500;
	}

	.description {
		max-width: 40em;
		color: var(--color-muted);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-lead);
	}

	.links {
		display: flex;
		column-gap: var(--space-250);
		padding: var(--space-0);
		list-style: none;

		@media (width >= 48rem) {
			justify-self: end;
		}

		a {
			display: inline-flex;
			align-items: center;
			gap: var(--space-050);
			min-height: 44px; /* hit area; color, underline and hover come from base.css */
			font-family: var(--font-mono);
			font-size: var(--font-size-small);
		}
	}

	.toggle {
		margin-block-start: var(--space-300);
	}
</style>
