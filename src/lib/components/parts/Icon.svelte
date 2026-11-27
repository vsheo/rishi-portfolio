<!--
	Outline icon from the registry in src/lib/icons.ts. Always decorative: the meaning
	lives in the text next to it. A standalone icon gets a .visually-hidden label from its parent.
-->
<script lang="ts">
	import { icons, type IconName } from '#lib';

	interface Props {
		name: IconName;
		/** CSS length; 1em scales the icon with the surrounding text. */
		size?: string;
		strokeWidth?: number;
	}

	let { name, size = '1em', strokeWidth = 1.5 }: Props = $props();
</script>

<svg
	class="icon"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={strokeWidth}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	{#each icons[name] as d (d)}
		<path {d} />
	{/each}
</svg>

<style>
	.icon {
		flex: none;
	}
</style>
