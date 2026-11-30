<!--
	One social link: a row in a list on mobile, a card from 48rem.
	The whole thing is one <a>; its accessible name ("LinkedIn in/yourname") comes from the text,
	both icons are aria-hidden through Icon.
-->
<script lang="ts">
	import { Icon, type SocialLink } from '#lib';

	interface Props {
		link: SocialLink;
	}

	let { link }: Props = $props();
</script>

<a class="social-link" href={link.href} rel={link.me ? 'me' : undefined}>
	<span class="icon"><Icon name={link.icon} /></span>
	<span class="name">{link.name}</span>
	<span class="handle">{link.handle}</span>
	<span class="arrow"><Icon name="arrow-up-right" /></span>
</a>

<style>
	/*
		Knobs, declared here and changed only by hover and the card breakpoint. A parent does
		not set these.

		knob                 row                    card
		--_border-color      (no border)            --color-border, hover --color-accent
		--_arrow-color       --color-muted          --color-muted, hover --color-accent
		--_arrow-shift       none                   none, hover translate(3px, -3px)
		--_name-decoration   none, hover underline  none
	*/

	.social-link {
		--_border-color: var(--color-border);
		--_arrow-color: var(--color-muted);
		--_arrow-shift: none;
		--_name-decoration: none;

		display: grid;
		grid-template-columns: auto 1fr auto;
		grid-template-areas:
			'icon name arrow'
			'icon handle arrow';
		align-items: center;
		column-gap: var(--space-200);
		min-height: 60px;
		padding-block: var(--space-150);
		padding-inline: var(--space-0);
		color: var(--color-text);
		text-decoration: none;
		transition:
			border-color var(--transition),
			color var(--transition);

		&:hover {
			--_name-decoration: underline;
		}

		@media (width >= 48rem) {
			grid-template-columns: 1fr auto;
			grid-template-areas:
				'icon arrow'
				'name name'
				'handle handle';
			align-items: start;
			align-content: start;
			gap: var(--space-175);
			height: 100%; /* equal-height cards in a grid row */
			padding: var(--space-250);
			border: 1px solid var(--_border-color);
			border-radius: var(--radius-12);
			background: var(--color-card);

			&:hover {
				--_border-color: var(--color-accent);
				--_arrow-color: var(--color-accent);
				--_arrow-shift: translate(3px, -3px);
				--_name-decoration: none;
			}
		}
	}

	/* Icon sizes, not text: Icon is 1em, so the wrapper's font-size sets it (22px row, 24px card). */
	.icon {
		grid-area: icon;
		font-size: 1.375rem;

		@media (width >= 48rem) {
			font-size: 1.5rem;
		}
	}

	.name {
		grid-area: name;
		font-family: var(--font-sans);
		font-size: var(--font-size-default);
		font-weight: 500;
		color: var(--color-text);
		text-decoration-line: var(--_name-decoration);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}

	.handle {
		grid-area: handle;
		min-width: 0;
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-secondary);
		line-height: var(--line-height-label);
		overflow-wrap: anywhere; /* long handles wrap in narrow cards instead of overflowing */
	}

	.arrow {
		grid-area: arrow;
		color: var(--_arrow-color);
		transform: var(--_arrow-shift);
		transition:
			color var(--transition),
			transform var(--transition);

		@media (width >= 48rem) {
			justify-self: end;
		}
	}
</style>
