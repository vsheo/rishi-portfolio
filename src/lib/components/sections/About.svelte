<!--
	Hero section: introduction, two actions, a meta line and the photo.
	The photo comes after the text in the DOM, so screen readers read text → photo.
	flex-wrap: wrap-reverse puts it on the line above the text when they do not fit side by side.
-->
<script lang="ts">
	import { Button, SectionTitle, blogUrl } from '#lib';
	import photo360 from '#lib/assets/profile-360.jpg';
	import photo720 from '#lib/assets/profile-720.jpg';
</script>

<section id="about" class="about" aria-labelledby="about-title">
	<div class="text">
		<SectionTitle
			label="about"
			title="Hi, I’m Viresh."
			id="about-title"
			level={1}
			meta="junior front-end developer"
		/>
		<p class="intro">
			I’m a front-end developer and a graduate of Frontend Design & Development (FDND) at the
			Amsterdam University of Applied Sciences. To me, well-written semantic HTML is the foundation
			of every website: it makes a site accessible, robust and easy to build on. From there I add
			modern CSS to make websites that look good and are pleasant to use for everyone.
		</p>
		<div class="actions">
			<Button href="#projects" label="View projects" />
			<Button href={blogUrl} variant="hollow" label="Read my writing" />
		</div>
		<ul class="meta">
			<li>Graduated: FDND · HvA</li>
			<li>Amsterdam, NL</li>
		</ul>
	</div>
	<img
		class="photo"
		src={photo720}
		srcset="{photo360} 360w, {photo720} 720w"
		sizes="(width >= 48rem) min(35vw, 360px), clamp(120px, 50vw, 220px)"
		width="720"
		height="900"
		alt="Viresh smiling, in a checked shirt, in front of a brick building"
		fetchpriority="high"
	/>
</section>

<style>
	.about {
		display: flex;
		flex-wrap: wrap-reverse;
		align-items: center;
		row-gap: var(--space-350);
		column-gap: var(--space-800);
		padding-block: var(--space-500) var(--space-800);

		@media (width >= 48rem) {
			padding-block: var(--space-1400) var(--space-1200);
		}
	}

	/*
		Mobile: the text fills the line, so the photo wraps above it.
		From 48rem: text and photo side by side; the text takes what the photo leaves.
	*/
	.text {
		flex: 1 1 100%;
		min-width: 0;

		@media (width >= 48rem) {
			flex-basis: 0;
		}
	}

	.intro {
		max-width: 34em;
		margin-block-start: var(--space-400);
		color: var(--color-text);
		font-size: var(--font-size-lead);
		line-height: var(--line-height-lead);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-150);
		margin-block-start: var(--space-400);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		column-gap: var(--space-150);
		margin-block-start: var(--space-400);
		padding: var(--space-0);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-label);
		list-style: none;

		li + li::before {
			content: '/' / '';
			margin-inline-end: var(--space-150);
			color: var(--color-muted);
		}
	}

	.photo {
		flex: none;
		/*
			Half the viewport up to 440px, the widest phones (195px at 390px). At most 220px,
			below the 240px it gets at 48rem.
		*/
		width: clamp(120px, 50vw, 220px);
		height: auto;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-12);
		background: var(--color-surface);

		/* About 240px at 48rem, growing to 360px from about 1110px. */
		@media (width >= 48rem) {
			width: min(35%, 360px);
		}
	}
</style>
