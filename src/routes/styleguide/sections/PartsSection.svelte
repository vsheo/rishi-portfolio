<!-- Shared parts from src/lib/components/parts/, one demo per variant. -->
<script lang="ts">
	import { dev } from '$app/env';
	import Button from '#lib/components/parts/Button.svelte';
	import Icon from '#lib/components/parts/Icon.svelte';
	import ProjectCard from '#lib/components/parts/ProjectCard.svelte';
	import SectionTitle from '#lib/components/parts/SectionTitle.svelte';
	import TagList from '#lib/components/parts/TagList.svelte';
	import ThemeToggle from '#lib/components/parts/ThemeToggle.svelte';
	import Header from '#lib/components/sections/Header.svelte';
	import { icons, type IconName, type Project } from '#lib';
	import type { StyleguideData } from '../resolve';

	/** Same props as the other sections; parts need no data. */
	interface Props {
		data: StyleguideData;
	}

	let { data: _data }: Props = $props();

	const iconNames = Object.keys(icons) as IconName[];

	let expanded = $state(false);

	/** Demo content only; the real project data comes with the Projects section. */
	const demoProjects: Project[] = [
		{
			id: 'demo-profile-card',
			title: 'Profile card v3.0',
			context: 'fdnd year 2',
			badge: 'v3.0',
			description:
				'This was my first project in SvelteKit. Here I learned what the different files in the routes folder do and how I can create and export components.',
			tags: ['sveltekit'],
			live: 'https://example.com/profile-card',
			github: 'https://example.com/profile-card-repo'
		},
		{
			id: 'demo-i-love-web',
			title: 'I Love Web',
			context: 'personal · learning journal',
			badge: 'live',
			description: 'Where I keep track of my progress and write my blogs.',
			tags: ['11ty'],
			github: 'https://example.com/i-love-web-repo'
		}
	];
</script>

<h3>section title</h3>

<!-- Hidden from the outline so the styleguide keeps a single real h1. -->
<div aria-hidden="true">
	<SectionTitle
		label="about"
		title="Hi, I'm Your Name."
		id="parts-demo-about"
		level={1}
		meta="junior front-end developer"
	/>
</div>
<p class="note">level 1, size h1, with meta</p>

<SectionTitle
	label="projects"
	title="Selected work"
	id="parts-demo-projects"
	meta="4 featured · 15 total"
/>
<p class="note">level 2, size h2, with meta</p>

<SectionTitle label="links" title="Find me online" id="parts-demo-links" size="h3" />
<p class="note">level 2, size h3, no meta</p>

<div class="knobs">
	<SectionTitle label="writing" title="Recent posts" id="parts-demo-knobs" meta="3 posts · 2026" />
</div>
<p class="note">knobs overridden: --_label-color muted, --_meta-gap space-100</p>

<h3>button</h3>

<div class="row">
	<Button href="#parts" label="View projects" />
	<Button href="https://example.com/blog" variant="hollow" label="Read the blog" />
</div>
<p class="note">solid + anchor → ↓ · hollow → no arrow</p>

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
<p class="note">compact · solid + external → ↗ · read as "Live site: Profile card v3.0"</p>

<div class="row">
	<Button
		variant="hollow"
		label={expanded ? 'Show fewer' : 'Show all 11 projects'}
		aria-expanded={expanded}
		onclick={() => (expanded = !expanded)}
	/>
</div>
<p class="note">button element, aria-expanded="{expanded}"</p>

<div class="row">
	<Button href="#parts" label="No arrow" iconEnd={false} />
	<Button href="#parts" variant="hollow" label="Forced arrow" iconEnd="arrow-right" />
</div>
<p class="note">overrides: iconEnd={'{'}false{'}'} · iconEnd="arrow-right"</p>

<h3>tag list</h3>

<TagList tags={['sveltekit', 'javascript', 'css']} />
<p class="note">ul aria-label="Tags"; the # comes from CSS and is not read out</p>

<h3>project card</h3>

<ul class="cards">
	{#each demoProjects as project (project.title)}
		<li><ProjectCard {project} /></li>
	{/each}
</ul>
<p class="note">
	no screenshot → placeholder · second card has repo only and a shorter text: equal height, buttons
	on the bottom edge
</p>

<h3>icons</h3>

<ul class="icons">
	{#each iconNames as name (name)}
		<li>
			<Icon {name} size="1.5rem" />
			<span class="note">{name}</span>
		</li>
	{/each}
</ul>
<p class="note">registry in src/lib/icons.ts; new icons show up here by themselves</p>

<h3>theme toggle</h3>

<ThemeToggle />
<p class="note">
	switches data-theme on html for this visit; icon and label follow the effective theme
</p>

<!-- Development only: the header's links point at sections that exist only on the home page,
	so the prerendered styleguide would fail on missing ids. -->
{#if dev}
	<h3>header</h3>

	<!-- Inert and hidden, so the styleguide gets no second nav and no duplicate tab stops. -->
	<div class="demo-frame" aria-hidden="true" inert>
		<Header />
	</div>
	<p class="note">menu button and theme button on mobile; inline nav with · from 48rem</p>
{/if}

<style>
	.knobs {
		--_label-color: var(--color-muted);
		--_meta-gap: var(--space-100);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-150);
	}

	.cards {
		display: grid;
		gap: var(--space-300);
		list-style: none;

		@media (width >= 48rem) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.icons {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-300);
		list-style: none;
	}

	.icons li {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-100);
	}

	.demo-frame {
		border: 1px solid var(--color-border);
	}

	.note {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);
	}
</style>
