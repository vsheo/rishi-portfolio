/** One language and its share of all counted bytes. */
export interface LanguageShare {
	name: string; // 'JavaScript', as GitHub names it
	percent: number; // 0–100, rounded to 1 decimal
}

/** Language stats for the Languages section, fetched once at build time. */
export interface LanguageStats {
	top: LanguageShare[]; // the 4 largest, largest first
	other: LanguageShare; // { name: 'Other', percent } = 100 − the sum of `top`
	otherLanguages: LanguageShare[]; // what "Other" contains, largest first
	updated: string; // ISO date of the build, e.g. '2026-11-29'
	repoCount: number; // repos that were counted
}
