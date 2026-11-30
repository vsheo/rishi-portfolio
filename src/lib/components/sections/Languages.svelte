<!--
	Languages: a stacked bar and a legend with percentages. The stats are fetched from the
	GitHub API at build time (src/lib/server/languages.ts) and passed in by the page.
-->
<script lang="ts">
	import { Icon, SectionTitle, type LanguageShare, type LanguageStats } from '#lib';

	interface Props {
		stats: LanguageStats | null;
	}

	let { stats }: Props = $props();

	const months = [
		'jan',
		'feb',
		'mar',
		'apr',
		'may',
		'jun',
		'jul',
		'aug',
		'sep',
		'oct',
		'nov',
		'dec'
	];

	/** '2026-11-29' → '29 nov 2026'. */
	function formatDate(iso: string): string {
		const [year, month, day] = iso.split('-').map(Number);
		return `${day} ${months[month - 1]} ${year}`;
	}

	/** 34.2 → '34.2'; anything under 0.1 → '<0.1'. */
	function format(percent: number): string {
		return percent < 0.1 ? '<0.1' : percent.toFixed(1);
	}

	const source = $derived(
		`source: github api · ${stats ? `updated ${formatDate(stats.updated)}` : 'unavailable'}`
	);

	// "Other" only exists when there are more than four languages.
	const items = $derived<LanguageShare[]>(
		stats ? [...stats.top, ...(stats.otherLanguages.length > 0 ? [stats.other] : [])] : []
	);

	const swatch = (index: number): string => `--_swatch: var(--color-lang-${index + 1})`;
</script>

{#snippet share(item: LanguageShare)}
	<span class="value">{format(item.percent)}</span><span class="unit">%</span>
{/snippet}

<section id="languages" class="languages" aria-labelledby="languages-title">
	<SectionTitle label="languages" title="What I write in" id="languages-title" meta={source} />

	{#if stats}
		<div class="bar" aria-hidden="true">
			{#each items as item, index (item.name)}
				<span class="segment" style="{swatch(index)}; flex-grow: {item.percent}"></span>
			{/each}
		</div>

		<ul class="legend">
			{#each stats.top as item, index (item.name)}
				<li class="item" style={swatch(index)}>
					<span class="name"><span class="swatch"></span>{item.name}</span>
					<span class="percent">{@render share(item)}</span>
				</li>
			{/each}

			{#if stats.otherLanguages.length > 0}
				<li class="item other" style={swatch(stats.top.length)}>
					<details>
						<summary>
							<span class="name">
								<span class="swatch"></span>{stats.other.name}
								<span class="chevron"><Icon name="chevron-down" /></span>
							</span>
							<span class="percent">{@render share(stats.other)}</span>
						</summary>
						<ul class="other-list">
							{#each stats.otherLanguages as language (language.name)}
								<li>{language.name} <span>{format(language.percent)}%</span></li>
							{/each}
						</ul>
					</details>
				</li>
			{/if}
		</ul>
	{:else}
		<p class="unavailable">Language data could not be loaded.</p>
	{/if}
</section>

<style>
	/*
		Knob, set inline per legend item and bar segment, so both read one color.

		knob        used on
		--_swatch   .segment, .swatch
	*/

	.languages {
		padding-block: var(--space-400) var(--space-800);
		border-block-start: 1px solid var(--color-border);

		@media (width >= 48rem) {
			padding-block-end: var(--space-1200);
		}
	}

	.bar {
		/* 3px gap and 14px height come from the spec; no token matches them. */
		display: flex;
		gap: 3px;
		height: 14px;
		margin-block-start: var(--space-500);
		border-radius: var(--radius-full);
		overflow: hidden;
	}

	.segment {
		/* flex-grow is set inline from the percentage, so the gaps never overflow the bar. */
		flex-shrink: 1;
		flex-basis: 0;
		background: var(--_swatch);
	}

	.legend {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		column-gap: var(--space-300);
		margin-block-start: var(--space-350);
		padding: var(--space-0);
		list-style: none;

		@media (width >= 64rem) {
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}
	}

	.item {
		padding-block: var(--space-200);
		border-block-start: 1px solid var(--color-border);
	}

	.name {
		display: flex;
		align-items: center;
		gap: var(--space-150);
		color: var(--color-text);
		font-family: var(--font-sans);
		font-size: var(--font-size-default);
		font-weight: 500;
		line-height: var(--line-height-default);
	}

	.swatch {
		flex: none;
		width: 10px;
		height: 10px;
		border-radius: 2px; /* from the spec; no token matches */
		background: var(--_swatch);
	}

	.percent {
		display: block;
		margin-block-start: var(--space-100);
		font-family: var(--font-mono);
	}

	.value {
		color: var(--color-text);
		font-size: var(--font-size-percent);
		line-height: var(--line-height-percent);
		font-variant-numeric: tabular-nums;
	}

	.unit {
		color: var(--color-muted);
		font-size: var(--font-size-secondary);
	}

	summary {
		display: block;
		min-height: 44px;
		list-style: none;
		cursor: pointer;

		&::-webkit-details-marker {
			display: none;
		}
	}

	.chevron {
		display: inline-flex;
		color: var(--color-muted);
		transition: transform var(--transition);

		details[open] & {
			transform: rotate(180deg);
		}
	}

	.other-list {
		display: grid;
		gap: var(--space-100);
		margin-block-start: var(--space-200);
		padding: var(--space-0);
		list-style: none;

		li {
			display: flex;
			justify-content: space-between;
			gap: var(--space-100);
			color: var(--color-muted);
			font-family: var(--font-sans);
			font-size: var(--font-size-secondary);
		}

		span {
			color: var(--color-text);
			font-family: var(--font-mono);
			font-variant-numeric: tabular-nums;
		}
	}

	.unavailable {
		margin-block-start: var(--space-500);
		color: var(--color-muted);
	}
</style>
