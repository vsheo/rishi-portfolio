<script lang="ts">
	import '#lib/styles/index.css';
	import type { Snippet } from 'svelte';
	import favicon from '#lib/assets/favicon.svg';
	import { Footer, Header } from '#lib';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link
		rel="preload"
		href="/fonts/space-grotesk-v22-latin-regular.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link
		rel="preload"
		href="/fonts/space-grotesk-v22-latin-500.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
</svelte:head>

<Header />

<a class="skip-link" href="#main">Skip to content</a>

{@render children()}

<Footer />
