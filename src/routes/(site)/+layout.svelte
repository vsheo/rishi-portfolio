<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Footer, Header } from '#lib';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<Header />

{@render children()}

<Footer />
