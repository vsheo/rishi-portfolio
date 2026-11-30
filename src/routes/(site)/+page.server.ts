import { getLanguageStats } from '#lib/server/languages.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	languages: await getLanguageStats()
});
