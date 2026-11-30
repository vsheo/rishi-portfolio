<!--
	One featured project. The card is not a link (it has two actions), so only the buttons react.
	The browser bar and the placeholder are decoration; the real screenshot has alt text.
	Height 100% plus the auto margin on the actions keeps cards in a grid row equal height,
	with the buttons on the bottom edge.
-->
<script lang="ts">
	import { Button, TagList, type Project } from '#lib';

	interface Props {
		project: Project;
	}

	let { project }: Props = $props();

	const tagLimit = 4; // tags shown on a card; the JSON keeps all
</script>

<article class="project-card">
	<div class="frame">
		<div class="bar" aria-hidden="true"><span></span><span></span><span></span></div>
		{#if project.screenshot}
			<img
				src={project.screenshot}
				alt="Screenshot of {project.title}"
				loading="lazy"
				width="1440"
				height="900"
			/>
		{:else}
			<div class="placeholder" aria-hidden="true">[screenshot · 16:10]</div>
		{/if}
	</div>
	<div class="body">
		<div class="meta-row">
			<p class="context">{project.context}</p>
			{#if project.badge}
				<p class="badge">{project.badge}</p>
			{/if}
		</div>
		<h3 class="title">{project.title}</h3>
		{#if project.description}
			<p class="description">{project.description}</p>
		{/if}
		{#if project.tags.length > 0}
			<div class="tags">
				<TagList tags={project.tags} limit={tagLimit} />
			</div>
		{/if}
		{#if project.live || project.github}
			<div class="actions">
				{#if project.live}
					<Button href={project.live} label="Live site" hiddenText={project.title} size="compact" />
				{/if}
				{#if project.github}
					<Button
						href={project.github}
						variant="hollow"
						iconStart="brand-github"
						label="GitHub repo"
						hiddenText={project.title}
						size="compact"
					/>
				{/if}
			</div>
		{/if}
	</div>
</article>

<style>
	.project-card {
		display: flex;
		flex-direction: column;
		height: 100%;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-12);
		background: var(--color-card);
		overflow: hidden;
	}

	.frame {
		border-block-end: 1px solid var(--color-border);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: var(--space-075);
		min-height: var(--space-350);
		padding-inline: var(--space-150);
		border-block-end: 1px solid var(--color-border);

		span {
			width: 8px;
			height: 8px;
			border-radius: var(--radius-full);
			background: var(--color-border);
		}
	}

	img,
	.placeholder {
		width: 100%;
		aspect-ratio: 16 / 10;
	}

	img {
		display: block;
		height: auto;
		object-fit: cover;
		object-position: top;
	}

	.placeholder {
		display: grid;
		place-items: center;
		background: var(--color-surface);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-secondary);
	}

	.body {
		display: flex;
		flex: 1;
		flex-direction: column;
		padding: var(--space-250);

		@media (width >= 48rem) {
			padding: var(--space-300);
		}
	}

	.meta-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-150);
	}

	.context,
	.badge {
		font-family: var(--font-mono);
		line-height: var(--line-height-tag);
	}

	.context {
		color: var(--color-muted);
		font-size: var(--font-size-secondary);
	}

	/* The auto margin keeps the badge on the right, also without a context. */
	.badge {
		flex: none;
		margin-inline-start: auto;
		padding: var(--space-025) var(--space-100);
		border: 1px solid var(--color-accent);
		border-radius: var(--radius-4);
		color: var(--color-accent);
		font-size: var(--font-size-small);
	}

	.meta-row + .title {
		margin-block-start: var(--space-200);
	}

	.description {
		margin-block-start: var(--space-100);
		color: var(--color-muted);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-lead);
	}

	.tags {
		margin-block-start: var(--space-200);
	}

	/* Auto margin pushes the buttons down; the padding keeps at least 24px above them. */
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-150);
		margin-block-start: auto;
		padding-block-start: var(--space-300);
	}
</style>
