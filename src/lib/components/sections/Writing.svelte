<!--
	Recent blog posts: one link per row, newest first, and a link to the blog.
	The data lives in src/lib/data/blog.ts.
-->
<script lang="ts">
	import { Icon, SectionTitle, blogUrl, type Post } from '#lib';

	interface Props {
		posts: Post[];
		limit?: number;
	}

	let { posts, limit = 3 }: Props = $props();

	const shown = $derived(posts.slice(0, limit));
</script>

<section id="writing" class="writing" aria-labelledby="writing-title">
	<div class="head">
		<SectionTitle label="writing" title="Recent posts" id="writing-title" />
		<a class="all" href={blogUrl}>All posts <Icon name="arrow-right" /></a>
	</div>
	{#if shown.length > 0}
		<ol class="posts">
			{#each shown as post (post.href)}
				<li>
					<a class="post" href={post.href}>
						<time datetime={post.date}>{post.date}</time>
						<span class="text">
							<h3 class="title">{post.title}</h3>
							<span class="summary">{post.summary}</span>
						</span>
						<span class="arrow"><Icon name="arrow-right" /></span>
					</a>
				</li>
			{/each}
		</ol>
	{:else}
		<p class="empty">No posts yet. <a href={blogUrl}>Read the blog</a></p>
	{/if}
</section>

<style>
	.writing {
		padding-block: var(--space-400) var(--space-800);
		border-block-start: 1px solid var(--color-border);

		@media (width >= 48rem) {
			padding-block-end: var(--space-1200);
		}
	}

	.head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: last baseline;
		gap: var(--space-200);
	}

	.all {
		display: inline-flex;
		flex: none;
		align-items: center;
		gap: var(--space-050);
		min-height: 44px;
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
	}

	.posts {
		margin-block-start: var(--space-350);
		padding: var(--space-0);
		list-style: none;

		li {
			border-block-start: 1px solid var(--color-border);
		}
	}

	.post {
		display: grid;
		margin-inline: calc(-1 * var(--space-100));
		padding: var(--space-300) var(--space-100);
		border-radius: var(--radius-4);
		color: inherit;
		text-decoration: none;

		/* 140px (date column) and 24px (arrow column) come from the spec; no token matches. */
		@media (width >= 48rem) {
			grid-template-columns: 140px 1fr 24px;
			column-gap: var(--space-300);
			align-items: baseline;
			padding-block: var(--space-350);
		}
	}

	time {
		margin-block-end: var(--space-100);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-tag);

		@media (width >= 48rem) {
			margin-block-end: var(--space-0);
		}
	}

	.text {
		min-width: 0;
	}

	.title {
		color: var(--color-text);
		font-size: var(--font-size-blog-title);
		font-weight: 500;
		line-height: var(--line-height-blog-title);
		transition: color var(--transition);
	}

	.summary {
		display: -webkit-box;
		margin-block-start: var(--space-100);
		overflow: hidden;
		color: var(--color-muted);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-lead);
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
	}

	.arrow {
		display: none;
		color: var(--color-muted);
		transition:
			transform var(--transition),
			color var(--transition);

		@media (width >= 48rem) {
			display: block;
		}
	}

	.post:hover {
		.title {
			color: var(--color-accent);
			text-decoration: underline 2px;
			text-underline-offset: 0.2em;
		}

		.arrow {
			color: var(--color-accent);
			transform: translate(4px, 0);
		}
	}

	.empty {
		margin-block-start: var(--space-350);
		color: var(--color-muted);
	}
</style>
