<!--
	Sets or removes data-theme on <html>. Not stored anywhere, and removed again when the
	styleguide is left, so it never leaks into the real site.
-->
<script>
	/** @type {('system' | 'light' | 'dark')[]} */
	const themes = ['system', 'light', 'dark'];

	/** @type {'system' | 'light' | 'dark'} */
	let theme = $state('system');

	$effect(() => {
		const root = document.documentElement;
		if (theme !== 'system') root.dataset.theme = theme;
		return () => {
			delete root.dataset.theme;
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
		font-size: var(--font-size-label);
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
