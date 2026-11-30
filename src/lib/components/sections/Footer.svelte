<!--
	Site footer and contact section: invitation, email, social links and a bottom bar.
	It sits outside <main>, so it sets its own width, like the header.
-->
<script lang="ts">
	import { Icon, SectionTitle, email, socialLinks } from '#lib';

	// The page is prerendered, so this is the build year.
	const year = new Date().getFullYear();
</script>

<footer id="contact" class="footer" aria-labelledby="contact-title">
	<div class="inner">
		<SectionTitle label="contact" title="Let’s work together" id="contact-title" />
		<p class="invite">Do you have a project or a question? Send me a message.</p>
		<a class="email" href="mailto:{email}">{email}</a>
		<ul class="social" aria-label="Social links">
			{#each socialLinks as link (link.href)}
				<li><a href={link.href} rel={link.me ? 'me' : undefined}>{link.name}</a></li>
			{/each}
		</ul>
		<div class="bottom">
			<p>
				<span class="copyright">©</span>
				{year} Vsheo · built with SvelteKit · <a href="/styleguide">styleguide</a>
			</p>
			<a href="#top">back to top <Icon name="arrow-up" /></a>
		</div>
	</div>
</footer>

<style>
	.footer {
		padding-block-start: var(--space-800);
		border-block-start: 1px solid var(--color-border);
		background: var(--color-surface);

		@media (width >= 48rem) {
			padding-block-start: var(--space-1200);
		}
	}

	/* Same width as the header and <main>. */
	.inner {
		max-width: 1120px;
		margin-inline: auto;
		padding-inline: var(--space-250);

		@media (width >= 48rem) {
			padding-inline: var(--space-500);
		}
	}

	.invite {
		max-width: 34em;
		margin-block-start: var(--space-300);
		color: var(--color-muted);
		font-size: var(--font-size-lead);
		line-height: var(--line-height-lead);
	}

	.email {
		display: inline-block;
		margin-block-start: var(--space-500);
		color: var(--color-text);
		font-family: var(--font-mono);
		font-size: var(--font-size-email);
		line-height: var(--line-height-blog-title);
		text-decoration: underline 2px var(--color-accent);
		text-underline-offset: 0.25em;
		overflow-wrap: anywhere;
		transition: color var(--transition);

		&:hover {
			color: var(--color-accent);
		}
	}

	.social {
		display: flex;
		flex-wrap: wrap;
		column-gap: var(--space-300);
		margin-block-start: var(--space-800);
		padding: var(--space-0);
		list-style: none;

		a {
			display: inline-flex;
			align-items: center;
			min-height: 44px;
			color: var(--color-text);
			font-family: var(--font-mono);
			font-size: var(--font-size-small);

			/* The class rule above outranks the base hover color, so it is restated here. */
			&:hover {
				color: var(--color-accent-hover);
			}
		}
	}

	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-150);
		margin-block-start: var(--space-600);
		padding-block: var(--space-300);
		border-block-start: 1px solid var(--color-border);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--font-size-secondary);

		a {
			display: inline-flex;
			align-items: center;
			gap: var(--space-050);
			min-height: 44px;
			color: var(--color-muted);

			&:hover {
				color: var(--color-accent-hover);
			}
		}
	}

	/* Space Mono draws © small and high; Space Grotesk draws it at full cap height. */
	.copyright {
		font-family: var(--font-sans);
	}
</style>
