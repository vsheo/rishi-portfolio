<!--
	Switches between light and dark. A choice that differs from the system preference is set as
	data-theme on <html> and stored in localStorage; choosing the system theme again removes both,
	so the site follows the system. src/app.html reads the stored value before the first paint.
	Icon and accessible name follow the effective theme through CSS, so they are right on
	first render without JavaScript.
-->
<script lang="ts">
	import { Icon } from '#lib';

	type Theme = 'light' | 'dark';

	/** Also read by the inline script in src/app.html. */
	const STORAGE_KEY = 'theme';

	function toggle(): void {
		const root = document.documentElement;
		const system: Theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
		const current = root.dataset.theme ?? system;
		const next: Theme = current === 'dark' ? 'light' : 'dark';

		if (next === system) delete root.dataset.theme;
		else root.dataset.theme = next;

		// Storage can be blocked; the toggle still works for this page.
		try {
			if (next === system) localStorage.removeItem(STORAGE_KEY);
			else localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore: nothing to persist to.
		}
	}
</script>

<button type="button" class="theme-toggle" onclick={toggle}>
	<span class="icon to-dark"><Icon name="moon" size="20px" /></span>
	<span class="icon to-light"><Icon name="sun" size="20px" /></span>
	<span class="to-dark visually-hidden">Switch to dark theme</span>
	<span class="to-light visually-hidden">Switch to light theme</span>
</button>

<style>
	/* Knobs: --_border-color (default --color-border). */
	.theme-toggle {
		--_border-color: var(--color-border);

		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		padding: var(--space-0);
		border: 1px solid var(--_border-color);
		border-radius: var(--radius-6);
		background: transparent;
		color: var(--color-text);
		cursor: pointer;
		transition: border-color var(--transition);
	}

	.theme-toggle:hover {
		--_border-color: var(--color-muted);
	}

	/* Wrapper around each Icon, so the theme rules below can reach it. */
	.icon {
		display: flex;
	}

	/* Light (default): offer dark. */
	.to-light {
		display: none;
	}

	/* Dark, from the system or forced: offer light. */
	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme='light'])) .to-dark {
			display: none;
		}

		:global(:root:not([data-theme='light'])) .to-light {
			display: flex;
		}
	}

	:global(:root[data-theme='dark']) .to-dark {
		display: none;
	}

	:global(:root[data-theme='dark']) .to-light {
		display: flex;
	}
</style>
