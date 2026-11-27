<!--
	Switches between light and dark for the current visit only; nothing is stored.
	Icon and accessible name follow the effective theme through CSS, so they are right on
	first render without JavaScript.
-->
<script lang="ts">
	function toggle(): void {
		const root = document.documentElement;
		const current =
			root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
		root.dataset.theme = current === 'dark' ? 'light' : 'dark';
	}
</script>

<button type="button" class="theme-toggle" onclick={toggle}>
	<svg
		class="to-dark"
		xmlns="http://www.w3.org/2000/svg"
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
	</svg>
	<svg
		class="to-light"
		xmlns="http://www.w3.org/2000/svg"
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
		<path
			d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"
		/>
	</svg>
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
			display: block;
		}
	}

	:global(:root[data-theme='dark']) .to-dark {
		display: none;
	}

	:global(:root[data-theme='dark']) .to-light {
		display: block;
	}
</style>
