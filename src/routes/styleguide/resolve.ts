import type { FontFace, TokenGroup } from './parse-css';

export interface Resolved {
	/** Computed value of every token, by name. */
	values: Record<string, string>;
	/** Palette token a color resolves to, by name. */
	palette: Record<string, string>;
	/** Measured px value of sizes, by name. */
	px: Record<string, string>;
}

export interface StyleguideData {
	groups: Record<string, TokenGroup>;
	fonts: FontFace[];
	utilities: string[];
	resolved: Resolved;
}

/** Groups whose tokens are measured as a width. */
const widthGroups = ['spacing', 'radius'];

/** Groups whose tokens are measured as a font size. */
const fontSizeGroups = ['font-sizes'];

/** Groups whose colors are mapped back to a palette token. */
const colorGroups = ['roles', 'lang'];

function toPx(value: string): string {
	const number = parseFloat(value);
	return Number.isNaN(number) ? value : `${Number(number.toFixed(2))}px`;
}

/**
 * Reads the current value of every token from the root element, and measures sizes on a probe
 * element (custom properties themselves compute to their declared text, not to px).
 */
export function resolveTokens(
	groups: Record<string, TokenGroup>,
	root: HTMLElement,
	probe: HTMLElement
): Resolved {
	const style = getComputedStyle(root);
	const all = Object.values(groups).flatMap((group) => group.tokens);

	const values: Record<string, string> = {};
	for (const { name } of all) values[name] = style.getPropertyValue(name).trim().toLowerCase();

	const byValue: Record<string, string> = {};
	for (const { name } of groups.palette.tokens) byValue[values[name]] ??= name;

	const palette: Record<string, string> = {};
	for (const id of colorGroups) {
		for (const { name } of groups[id].tokens) palette[name] = byValue[values[name]] ?? '?';
	}

	const px: Record<string, string> = {};
	const probeStyle = getComputedStyle(probe);
	const measure = (ids: string[], property: 'width' | 'font-size') => {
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
