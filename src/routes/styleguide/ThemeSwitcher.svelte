<!--
	Temporary theme preview: sets or removes data-theme on <html>. Starts on the theme the page
	had on arrival (the site's choice, if any) and restores it when the styleguide is left, so the
	preview never leaks into the real site. Never writes to localStorage.
-->
<script lang="ts">
	type Theme = 'system' | 'light' | 'dark';

	const themes: Theme[] = ['system', 'light', 'dark'];

	/** The theme <html> had when the styleguide opened; restored on leave. */
	function arrivalTheme(): Theme {
		if (typeof document === 'undefined') return 'system';
		const value = document.documentElement.dataset.theme;
		return value === 'light' || value === 'dark' ? value : 'system';
	}

	const initial = arrivalTheme();

	let theme = $state<Theme>(initial);

	$effect(() => {
		const root = document.documentElement;
		if (theme === 'system') delete root.dataset.theme;
		else root.dataset.theme = theme;
	});

	$effect(() => {
		return () => {
			const root = document.documentElement;
			if (initial === 'system') delete root.dataset.theme;
			else root.dataset.theme = initial;
		};
	});
</script>

<div class="switcher" role="group" aria-label="Theme">
	{#each themes as option (option)}
		<button type="button" aria-pressed={theme === option} onclick={() => (theme = option)}>
			{option}
		</button>
	{/each}
</div>

<style>
	.switcher {
		display: flex;
		flex: none;
		gap: var(--space-050);
	}

	button {
		--_background: transparent;
		--_color: var(--color-muted);
		--_border-color: var(--color-border);

		min-height: 44px;
		padding-inline: var(--space-100);
		border: 1px solid var(--_border-color);
		border-radius: var(--radius-6);
		background: var(--_background);
		color: var(--_color);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-button);
		cursor: pointer;
		transition:
			color var(--transition),
			border-color var(--transition),
			background-color var(--transition);
	}

	button:hover {
		--_color: var(--color-text);
		--_border-color: var(--color-muted);
	}

	button[aria-pressed='true'] {
		--_background: var(--color-accent);
		--_color: var(--color-on-accent);
		--_border-color: var(--color-accent);
	}
</style>
