<!--
	Site header: wordmark, main navigation and theme button.
	The tab order differs per width (desktop: nav before theme button; mobile: theme button
	before the menu), so the theme button is rendered twice and only one is shown at a time.
	The hidden one has display: none and is neither focusable nor read.
-->
<script lang="ts">
	import ThemeToggle from '#lib/components/parts/ThemeToggle.svelte';
	import { navigation } from '#lib';

	const menuId = 'main-menu';

	let open = $state(false);
	let activeId = $state<string | null>(null);
	let menuButton = $state<HTMLButtonElement>();

	function close(): void {
		open = false;
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (open && event.key === 'Escape') {
			open = false;
			menuButton?.focus();
		}
	}

	// Close the menu when the viewport reaches the desktop layout.
	$effect(() => {
		const desktop = matchMedia('(width >= 48rem)');
		const onChange = (event: MediaQueryListEvent): void => {
			if (event.matches) open = false;
		};
		desktop.addEventListener('change', onChange);
		return () => desktop.removeEventListener('change', onChange);
	});

	// Mark the link of the section that crosses a band near the top of the viewport.
	$effect(() => {
		const sections = navigation
			.map((item) => document.getElementById(item.id))
			.filter((element): element is HTMLElement => element !== null);
		if (sections.length === 0) return;

		const visible = new Set<string>();
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) visible.add(entry.target.id);
					else visible.delete(entry.target.id);
				}
				activeId = navigation.find((item) => visible.has(item.id))?.id ?? null;
			},
			{ rootMargin: '-40% 0px -55% 0px' }
		);
		for (const section of sections) observer.observe(section);
		return () => observer.disconnect();
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="header">
	<div class="inner">
		<a class="wordmark" href="#about">~/viresh</a>

		<div class="toggle toggle-mobile">
			<ThemeToggle />
		</div>

		<button
			bind:this={menuButton}
			type="button"
			class="menu-button"
			aria-expanded={open}
			aria-controls={menuId}
			onclick={() => (open = !open)}
		>
			{open ? 'close' : 'menu'}
			<svg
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
				{#if open}
					<path d="M18 6l-12 12" />
					<path d="M6 6l12 12" />
				{:else}
					<path d="M4 8l16 0" />
					<path d="M4 16l16 0" />
				{/if}
			</svg>
		</button>

		<nav class="nav" aria-label="Main">
			<ul id={menuId} class="nav-list" class:open>
				{#each navigation as item (item.id)}
					<li>
						<a
							class="nav-link"
							href="#{item.id}"
							aria-current={activeId === item.id ? 'true' : undefined}
							onclick={close}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="toggle toggle-desktop">
			<ThemeToggle />
		</div>
	</div>
</header>

<style>
	.header {
		border-block-end: 1px solid var(--color-border);
	}

	/* Mobile: bar of 64px (--space-800), the open menu as a second row below it. */
	.inner {
		display: grid;
		grid-template-columns: 1fr auto auto;
		grid-template-rows: var(--space-800);
		align-items: center;
		column-gap: var(--space-150);
		max-width: 1120px;
		margin-inline: auto;
		padding-inline: var(--space-250);
	}

	.wordmark {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		min-height: 44px;
		color: var(--color-text);
		font-family: var(--font-mono);
		font-size: var(--font-size-large);
		font-weight: 700;
		line-height: var(--line-height-button);
		text-decoration-line: none;
	}

	.wordmark:hover {
		color: var(--color-text);
		text-decoration-line: underline;
	}

	.toggle {
		display: flex;
	}

	.toggle-desktop {
		display: none;
	}

	/* Knobs: --_border-color (default --color-border). */
	.menu-button {
		--_border-color: var(--color-border);

		display: inline-flex;
		align-items: center;
		gap: var(--space-100);
		min-height: 44px;
		padding-inline: var(--space-150);
		border: 1px solid var(--_border-color);
		border-radius: var(--radius-6);
		background: transparent;
		color: var(--color-text);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-button);
		cursor: pointer;
		transition: border-color var(--transition);
	}

	.menu-button:hover {
		--_border-color: var(--color-muted);
	}

	.nav {
		grid-column: 1 / -1;
	}

	.nav-list {
		display: none;
		list-style: none;
	}

	.nav-list.open {
		display: block;
	}

	.nav-list li {
		border-block-start: 1px solid var(--color-border);
	}

	/* Knobs: --_link-color (default --color-muted). */
	.nav-link {
		--_link-color: var(--color-muted);

		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--_link-color);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		line-height: var(--line-height-button);
		text-decoration-line: none;
		transition: color var(--transition);
	}

	.nav-link:hover {
		--_link-color: var(--color-text);

		text-decoration-line: underline;
	}

	.nav-link[aria-current='true'] {
		--_link-color: var(--color-accent);
	}

	@media (width >= 48rem) {
		.inner {
			grid-template-rows: 72px;
			column-gap: var(--space-350);
			padding-inline: var(--space-500);
		}

		.toggle-mobile,
		.menu-button {
			display: none;
		}

		.toggle-desktop {
			display: flex;
		}

		.nav {
			grid-column: auto;
		}

		.nav-list,
		.nav-list.open {
			display: flex;
			align-items: center;
		}

		.nav-list li {
			display: flex;
			align-items: center;
			border-block-start: none;
		}

		.nav-list li + li::before {
			content: '·' / '';
			margin-inline: var(--space-100);
			color: var(--color-muted);
			font-family: var(--font-mono);
			font-size: var(--font-size-small);
		}
	}
</style>
