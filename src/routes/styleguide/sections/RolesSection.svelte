<script lang="ts">
	import List from '../List.svelte';
	import Swatch from '../Swatch.svelte';
	import type { StyleguideData } from '../resolve';

	interface Props {
		data: StyleguideData;
	}

	let { data }: Props = $props();

	const backgrounds = ['--color-bg', '--color-surface', '--color-card'];
	const inks = ['--color-text', '--color-muted'];
</script>

<List label="Color roles" layout="grid">
	{#each data.groups.roles.tokens as token (token.name)}
		<Swatch
			color="var({token.name})"
			name={token.name}
			detail={data.resolved.palette[token.name] ?? '…'}
		/>
	{/each}
</List>

<h3>text on background</h3>
<ul class="checks" aria-label="Text on background">
	{#each backgrounds as background (background)}
		<li class="check" style:--_background="var({background})">
			<span class="mono caption">on {background}</span>
			{#each inks as ink (ink)}
				<span style:color="var({ink})">{ink.replace('--color-', '')}: judge my vow</span>
			{/each}
		</li>
	{/each}
	<li class="check" style:--_background="var(--color-accent)" style:color="var(--color-on-accent)">
		<span class="mono caption">on --color-accent</span>
		<span>on-accent: judge my vow</span>
	</li>
</ul>

<style>
	.checks {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
		gap: var(--space-200);
		list-style: none;
	}

	.check {
		display: flex;
		flex-direction: column;
		gap: var(--space-050);
		padding: var(--space-250);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-12);
		background: var(--_background);
	}

	.caption {
		font-size: var(--font-size-small);
		line-height: var(--line-height-tag);
	}
</style>
