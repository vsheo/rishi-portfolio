<script>
	import List from '../List.svelte';
	import TokenRow from '../TokenRow.svelte';

	/** @type {{ data: import('../resolve.js').StyleguideData }} */
	let { data } = $props();

	/** Levels set in Space Mono (design spec, Typography); the rest use Space Grotesk. */
	const monoLevels = ['role', 'button', 'label', 'tag', 'percent', 'email'];

	/** Levels with weight 500 (design spec, Typography). */
	const mediumLevels = ['h1', 'h2', 'h3', 'blog-title'];

	/** @param {string} name */
	const has = (name) =>
		Object.values(data.groups).some((g) => g.tokens.some((t) => t.name === name));

	/** @param {string} name */
	const level = (name) => name.replace(/^--[a-z]+-[a-z]+-/, '');

	const sizes = $derived(
		data.groups['font-sizes'].tokens.map((token) => {
			const id = level(token.name);
			const lineHeight = has(`--line-height-${id}`)
				? `--line-height-${id}`
				: '--line-height-default';
			const letterSpacing = has(`--letter-spacing-${id}`) ? `--letter-spacing-${id}` : '';
			return { ...token, id, lineHeight, letterSpacing };
		})
	);

	/** @param {string} id */
	const sizeFor = (id) =>
		has(`--font-size-${id}`) ? `var(--font-size-${id})` : 'var(--font-size-h2)';
</script>

<h3>font sizes</h3>
<List label="Font sizes">
	{#each sizes as size (size.name)}
		<TokenRow
			name={size.name}
			details={[size.value, data.resolved.px[size.name] ?? '…', size.lineHeight]}
		>
			<p
				class="sample"
				style:font-family={monoLevels.includes(size.id) ? 'var(--font-mono)' : 'var(--font-sans)'}
				style:font-weight={mediumLevels.includes(size.id) ? 500 : 400}
				style:font-size="var({size.name})"
				style:line-height="var({size.lineHeight})"
				style:letter-spacing={size.letterSpacing ? `var(${size.letterSpacing})` : null}
			>
				Sphinx of black quartz, judge my vow.
			</p>
		</TokenRow>
	{/each}
</List>

<h3>line heights</h3>
<List label="Line heights">
	{#each data.groups['line-heights'].tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value, token.note].filter(Boolean)}>
			<p class="lines" style:line-height="var({token.name})">
				Sphinx of black quartz,<br />judge my vow.
			</p>
		</TokenRow>
	{/each}
</List>

<h3>letter spacing</h3>
<List label="Letter spacing">
	{#each data.groups['letter-spacing'].tokens as token (token.name)}
		<TokenRow name={token.name} details={[token.value]}>
			<p
				class="word"
				style:font-size={sizeFor(level(token.name))}
				style:letter-spacing="var({token.name})"
			>
				Portfolio
			</p>
		</TokenRow>
	{/each}
</List>

<style>
	.sample {
		overflow-wrap: anywhere;
	}

	.lines {
		display: inline-block;
		background: var(--color-surface);
	}

	.word {
		font-weight: 500;
		line-height: var(--line-height-button);
	}
</style>
