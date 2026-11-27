/**
 * @typedef {import('./parse-css.js').TokenGroup} TokenGroup
 * @typedef {import('./parse-css.js').FontFace} FontFace
 *
 * @typedef {object} Resolved
 * @property {Record<string, string>} values  computed value of every token, by name
 * @property {Record<string, string>} palette palette token a color resolves to, by name
 * @property {Record<string, string>} px      measured px value of sizes, by name
 *
 * @typedef {object} StyleguideData
 * @property {Record<string, TokenGroup>} groups
 * @property {FontFace[]} fonts
 * @property {string[]} utilities
 * @property {Resolved} resolved
 */

/** Groups whose tokens are measured as a width. */
const widthGroups = ['spacing', 'radius'];

/** Groups whose tokens are measured as a font size. */
const fontSizeGroups = ['font-sizes'];

/** Groups whose colors are mapped back to a palette token. */
const colorGroups = ['roles', 'lang'];

/** @param {string} value */
function toPx(value) {
	const number = parseFloat(value);
	return Number.isNaN(number) ? value : `${Number(number.toFixed(2))}px`;
}

/**
 * Reads the current value of every token from the root element, and measures sizes on a probe
 * element (custom properties themselves compute to their declared text, not to px).
 * @param {Record<string, TokenGroup>} groups
 * @param {HTMLElement} root
 * @param {HTMLElement} probe
 * @returns {Resolved}
 */
export function resolveTokens(groups, root, probe) {
	const style = getComputedStyle(root);
	const all = Object.values(groups).flatMap((group) => group.tokens);

	/** @type {Record<string, string>} */
	const values = {};
	for (const { name } of all) values[name] = style.getPropertyValue(name).trim().toLowerCase();

	/** @type {Record<string, string>} */
	const byValue = {};
	for (const { name } of groups.palette.tokens) byValue[values[name]] ??= name;

	/** @type {Record<string, string>} */
	const palette = {};
	for (const id of colorGroups) {
		for (const { name } of groups[id].tokens) palette[name] = byValue[values[name]] ?? '?';
	}

	/** @type {Record<string, string>} */
	const px = {};
	const probeStyle = getComputedStyle(probe);
	/**
	 * @param {string[]} ids
	 * @param {'width' | 'font-size'} property
	 */
	const measure = (ids, property) => {
		for (const id of ids) {
			for (const { name } of groups[id].tokens) {
				probe.style.setProperty(property, `var(${name})`);
				px[name] = toPx(probeStyle.getPropertyValue(property));
			}
		}
		probe.style.removeProperty(property);
	};
	measure(widthGroups, 'width');
	measure(fontSizeGroups, 'font-size');

	return { values, palette, px };
}
