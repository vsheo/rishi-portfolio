<script lang="ts">
	import { Button, SectionTitle } from '#lib';

	let expanded = $state(false);
</script>

<main id="main">
	<!-- Temporary placeholder; will be replaced by the section components. -->
	<SectionTitle
		label="about"
		title="Hi, I'm Your Name."
		id="about-title"
		level={1}
		meta="junior front-end developer"
	/>

	<SectionTitle
		label="projects"
		title="Selected work"
		id="projects-title"
		meta="4 featured · 15 total"
	/>

	<SectionTitle label="links" title="Find me online" id="links-title" size="h3" />

	<!-- Temporary button check; remove when the real sections arrive. -->
	<section class="button-check" aria-labelledby="button-check-title">
		<h2 id="button-check-title">Button check</h2>

		<h3>hero (default size)</h3>
		<div class="row">
			<Button href="#projects" label="View projects" />
			<Button href="https://example.com/blog" variant="hollow" label="Read the blog" />
		</div>

		<h3>project card (compact)</h3>
		<div class="row">
			<Button
				href="https://example.com"
				label="Live site"
				hiddenText="Profile card v3.0"
				size="compact"
			/>
			<Button
				href="https://github.com/example/profile-card"
				variant="hollow"
				iconStart="brand-github"
				label="GitHub repo"
				size="compact"
			/>
		</div>

		<h3>action button (no href)</h3>
		<div class="row">
			<Button
				variant="hollow"
				label={expanded ? 'Show fewer' : 'Show all 11 projects'}
				aria-expanded={expanded}
				onclick={() => (expanded = !expanded)}
			/>
			<Button label="Solid action" />
		</div>

		<h3>auto arrow per href</h3>
		<div class="row">
			<Button href="#projects" label="Anchor ↓" />
			<Button href="https://example.com" label="https ↗" />
			<Button href="//example.com" label="Protocol-relative ↗" />
			<Button href="/about" label="Relative, none" />
			<Button href="#projects" variant="hollow" label="Hollow anchor, none" />
		</div>

		<h3>overrides</h3>
		<div class="row">
			<Button href="#projects" label="iconEnd false" iconEnd={false} />
			<Button href="#projects" variant="hollow" label="iconEnd arrow-right" iconEnd="arrow-right" />
			<Button
				href="https://github.com/example"
				iconStart="brand-github"
				label="Both icons"
				iconEnd="arrow-up-right"
			/>
		</div>

		<h3>all variants × sizes</h3>
		<div class="row">
			<Button href="#projects" label="solid default" />
			<Button href="#projects" label="solid compact" size="compact" />
			<Button href="#projects" variant="hollow" label="hollow default" />
			<Button href="#projects" variant="hollow" label="hollow compact" size="compact" />
		</div>
	</section>
</main>

<style>
	.button-check {
		display: grid;
		gap: var(--space-200);
		padding: var(--space-300);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-150);
	}
</style>
