import { getLanguageStats } from '#lib/server/languages.ts';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => ({
	languages: await getLanguageStats()
});
