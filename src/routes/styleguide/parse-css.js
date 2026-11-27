/*
 * Small regex-based parsers for the global CSS files, so the styleguide builds its lists from
 * the CSS itself. They expect one declaration per line, as Prettier writes them.
 */

/**
 * @typedef {{ name: string, value: string, note: string }} Token
 * @typedef {{ id: string, title: string, tokens: Token[] }} TokenGroup
 * @typedef {{ family: string, weight: string, style: string, file: string }} FontFace
 */

/**
 * @param {string} css
 * @returns {string}
 */
function stripComments(css) {
	return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/**
 * Returns the body of the first `:root { … }` block, without the braces.
 * @param {string} css
 * @returns {string}
 */
export function firstRootBlock(css) {
	const start = css.search(/:root\s*\{/);
	if (start === -1) return '';
	const open = css.indexOf('{', start);
	let depth = 0;
	for (let i = open; i < css.length; i++) {
		if (css[i] === '{') depth++;
		if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
	}
	return css.slice(open + 1);
}

/**
 * Parses every `--name: value;` line, with an optional trailing comment as the note.
 * @param {string} block
 * @returns {Token[]}
 */
export function parseCustomProperties(block) {
	const line = /^\s*(--[\w-]+)\s*:\s*([^;]+);[ \t]*(?:\/\*\s*(.*?)\s*\*\/)?/gm;
	return [...block.matchAll(line)].map(([, name, value, note]) => ({
		name,
		value: value.trim(),
		note: note ?? ''
	}));
}

/** @type {{ id: string, title: string, test: (name: string) => boolean }[]} */
const tokenGroups = [
	{
		id: 'palette',
		title: 'Palette',
		test: (name) => name === '--white' || /^--(sage|forest)-/.test(name)
	},
	{
		id: 'roles',
		title: 'Roles',
		test: (name) => name.startsWith('--color-') && !name.startsWith('--color-lang-')
	},
	{ id: 'lang', title: 'Language ramp', test: (name) => name.startsWith('--color-lang-') },
	{
		id: 'spacing',
		title: 'Spacing',
		test: (name) => name === '--spacing-base-unit' || name.startsWith('--space-')
	},
	{ id: 'radius', title: 'Radius', test: (name) => name.startsWith('--radius-') },
	{
		id: 'fonts',
		title: 'Fonts',
		test: (name) => name === '--font-sans' || name === '--font-mono'
	},
	{ id: 'font-sizes', title: 'Font sizes', test: (name) => name.startsWith('--font-size-') },
	{ id: 'line-heights', title: 'Line heights', test: (name) => name.startsWith('--line-height-') },
	{
		id: 'letter-spacing',
		title: 'Letter spacing',
		test: (name) => name.startsWith('--letter-spacing-')
	},
	{ id: 'motion', title: 'Motion', test: (name) => name === '--transition' }
];

/**
 * Sorts tokens into the known groups; anything else lands in `other`.
 * @param {Token[]} tokens
 * @returns {Record<string, TokenGroup>}
 */
export function groupTokens(tokens) {
	/** @type {Record<string, TokenGroup>} */
	const groups = {};
	for (const { id, title } of tokenGroups) groups[id] = { id, title, tokens: [] };
	groups.other = { id: 'other', title: 'Other', tokens: [] };

	for (const token of tokens) {
		const group = tokenGroups.find(({ test }) => test(token.name));
		groups[group?.id ?? 'other'].tokens.push(token);
	}
	return groups;
}

/**
 * Parses the tokens of the first `:root` block and groups them.
 * @param {string} css
 * @returns {Record<string, TokenGroup>}
 */
export function parseTokens(css) {
	return groupTokens(parseCustomProperties(firstRootBlock(css)));
}

/**
 * @param {string} body
 * @param {string} property
 * @returns {string}
 */
function readDeclaration(body, property) {
	const match = body.match(new RegExp(`^\\s*${property}\\s*:\\s*([^;]+);`, 'm'));
	return match ? match[1].trim() : '';
}

/**
 * Parses each `@font-face` rule for family, weight, style and file name.
 * @param {string} css
 * @returns {FontFace[]}
 */
export function parseFontFaces(css) {
	return [...stripComments(css).matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => {
		const url = readDeclaration(body, 'src').match(/url\(\s*['"]?([^'")]+)/)?.[1] ?? '';
		return {
			family: readDeclaration(body, 'font-family').replace(/['"]/g, ''),
			weight: readDeclaration(body, 'font-weight') || '400',
			style: readDeclaration(body, 'font-style') || 'normal',
			file: url.split('/').pop() ?? ''
		};
	});
}

/**
 * Lists the class names used in selectors, in order of first appearance.
 * @param {string} css
 * @returns {string[]}
 */
export function parseClassNames(css) {
	const selectors = [...stripComments(css).matchAll(/([^{}]+)\{/g)].map(([, selector]) => selector);
	const names = selectors.flatMap((selector) =>
		[...selector.matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)].map(([, name]) => name)
	);
	return [...new Set(names)];
}
