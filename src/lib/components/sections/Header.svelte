<!--
	Site header: wordmark, main navigation and theme button.
-->
<script lang="ts">
	import ThemeToggle from '#lib/components/parts/ThemeToggle.svelte';
	import { Icon, navigation } from '#lib';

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

<header id="top" class="header">
	<div class="inner">
		<a class="wordmark" href="#about">~/viresh</a>

		<button
			bind:this={menuButton}
			type="button"
			class="menu-button"
			aria-expanded={open}
			aria-controls={menuId}
			onclick={() => (open = !open)}
		>
			{open ? 'close' : 'menu'}
			<Icon name={open ? 'x' : 'menu-2'} size="20px" />
		</button>

		<nav class="nav" aria-label="Main">
			<div id={menuId} class="menu" class:open>
				<ul class="nav-list">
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
			</div>
		</nav>

		<div class="toggle">
			<ThemeToggle />
		</div>
	</div>
</header>

<style>
	.header {
		border-block-end: 1px solid var(--color-border);
	}

	/*
		Mobile: bar of 64px (--space-800), the open menu as a second row below it.
		The theme button comes after the menu button in the HTML (so on desktop the Tab order
		is nav links, then theme button) but sits before it visually on mobile. This is
		deliberate: on mobile almost everyone taps, so the visual order wins there.
	*/
	.inner {
		display: grid;
		grid-template-areas:
			'wordmark toggle menu'
			'nav nav nav';
		grid-template-columns: 1fr auto auto;
		grid-template-rows: var(--space-800) auto;
		align-items: center;
		column-gap: var(--space-150);
		max-width: 1120px;
		margin-inline: auto;
		padding-inline: var(--space-250);

		@media (width >= 48rem) {
			grid-template-areas: 'wordmark nav toggle';
			grid-template-rows: 72px;
			column-gap: var(--space-350);
			padding-inline: var(--space-500);
		}
	}

	.wordmark {
		grid-area: wordmark;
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

		&:hover {
			color: var(--color-text);
			text-decoration-line: underline;
		}
	}

	.toggle {
		grid-area: toggle;
		display: flex;
	}

	/* Knobs: --_border-color (default --color-border). */
	.menu-button {
		--_border-color: var(--color-border);

		grid-area: menu;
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

		&:hover {
			--_border-color: var(--color-muted);
		}

		@media (width >= 48rem) {
			display: none;
		}
	}

	.nav {
		grid-area: nav;
	}

	/* Mobile menu: the single row grows from 0fr to 1fr. Hidden links are not focusable or read. */
	.menu {
		display: grid;
		grid-template-rows: 0fr;
		visibility: hidden;
		transition:
			grid-template-rows var(--transition),
			visibility var(--transition) allow-discrete;

		&.open {
			grid-template-rows: 1fr;
			visibility: visible;
		}

		/* The wrapper has no effect on desktop: the list is always visible inline. */
		@media (width >= 48rem) {
			display: contents;
			visibility: visible;
			transition: none;
		}
	}

	/*
		overflow: hidden clips the list while the row grows. The padding with an equal negative
		margin leaves room for the focus ring of the links without changing the layout.
	*/
	.nav-list {
		min-height: 0;
		margin: calc(-1 * var(--space-075));
		padding: var(--space-075);
		overflow: hidden;
		list-style: none;

		li {
			border-block-start: 1px solid var(--color-border);
		}

		@media (width >= 48rem) {
			display: flex;
			align-items: center;
			margin: var(--space-0);
			padding: var(--space-0);
			overflow: visible;

			li {
				display: flex;
				align-items: center;
				border-block-start: none;
			}

			li + li::before {
				content: '·' / '';
				margin-inline: var(--space-100);
				color: var(--color-muted);
				font-family: var(--font-mono);
				font-size: var(--font-size-small);
			}
		}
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

		&:hover {
			--_link-color: var(--color-text);
			text-decoration-line: underline;
		}

		&[aria-current='true'] {
			--_link-color: var(--color-accent);
		}
	}
</style>
