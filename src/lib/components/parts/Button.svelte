<!--
	Button in two variants. With `href` it renders an <a> (navigation), without it a
	<button type="button"> (an action on the page).
	The trailing arrow follows from the link by default: solid + '#…' → ↓, solid + external → ↗,
	otherwise none. `iconEnd={false}` suppresses it, a name forces one.
-->
<script lang="ts">
	import type { IconName } from '#lib';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import Icon from './Icon.svelte';

	// The same rest object is spread onto either <a> or <button>, so it must be valid for both:
	// the intersection is the narrowest type that fits both elements without a cast. The own
	// props, `class`, `type` and `children` are left out because the component sets them itself.
	type RestProps = Omit<
		HTMLAnchorAttributes & HTMLButtonAttributes,
		'href' | 'class' | 'type' | 'children'
	>;

	interface Props extends RestProps {
		label: string;
		href?: string;
		variant?: 'solid' | 'hollow';
		/** compact = inside cards */
		size?: 'default' | 'compact';
		/** Leading icon, such as a brand logo; always chosen by the caller. */
		iconStart?: IconName;
		/** Trailing icon; 'auto' picks the arrow from `href` and `variant`. */
		iconEnd?: IconName | 'auto' | false;
		/** Visually hidden suffix, read as "label: hiddenText". */
		hiddenText?: string;
	}

	let {
		label,
		href,
		variant = 'solid',
		size = 'default',
		iconStart,
		iconEnd = 'auto',
		hiddenText,
		...rest
	}: Props = $props();

	const trailingIcon = $derived.by((): IconName | undefined => {
		if (iconEnd !== 'auto') return iconEnd || undefined;
		if (variant !== 'solid' || !href) return undefined;
		if (href.startsWith('#')) return 'arrow-down';
		if (/^(https?:)?\/\//.test(href)) return 'arrow-up-right';
		return undefined;
	});

	const classes = $derived(['button', variant, size === 'compact' && 'compact']);
</script>

{#snippet content()}
	{#if iconStart}<Icon name={iconStart} />{/if}
	<span>
		{label}{#if hiddenText}<span class="visually-hidden">: {hiddenText}</span>{/if}
	</span>
	{#if trailingIcon}<Icon name={trailingIcon} strokeWidth={2} />{/if}
{/snippet}

{#if href}
	<a {...rest} {href} class={classes}>{@render content()}</a>
{:else}
	<button {...rest} type="button" class={classes}>{@render content()}</button>
{/if}

<style>
	/*
		Knobs, declared here and changed only by variant and state classes. Variants are the
		API; a parent does not set these.

		knob                solid                   hollow
		--_background       --color-accent          transparent
		--_color            --color-on-accent       --color-text
		--_border-color     --color-accent          --color-muted
		--_font-weight      700                     400
		--_padding-inline   --space-250 (compact: --space-200)
	*/

	.button {
		--_padding-inline: var(--space-250);

		display: inline-flex;
		align-items: center;
		gap: var(--space-100);
		min-height: 44px;
		padding-block: 0;
		padding-inline: var(--_padding-inline);
		border: 1px solid var(--_border-color);
		border-radius: var(--radius-6);
		background-color: var(--_background);
		color: var(--_color);
		font-family: var(--font-mono);
		font-size: var(--font-size-small);
		font-weight: var(--_font-weight);
		line-height: var(--line-height-button);
		text-decoration: none;
		white-space: nowrap;
		cursor: pointer;
		transition:
			background-color var(--transition),
			border-color var(--transition),
			color var(--transition);
	}

	.compact {
		--_padding-inline: var(--space-200);
	}

	.solid {
		--_background: var(--color-accent);
		--_color: var(--color-on-accent);
		--_border-color: var(--color-accent);
		--_font-weight: 700;

		&:hover {
			--_background: var(--color-accent-hover);
			--_border-color: var(--color-accent-hover);
		}
	}

	.hollow {
		--_background: transparent;
		--_color: var(--color-text);
		--_border-color: var(--color-muted);
		--_font-weight: 400;

		&:hover {
			--_background: var(--color-surface);
			--_border-color: var(--color-text);
		}
	}
</style>
