import { dev } from '$app/env';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

/** Development-only route: responds with 404 in production builds. */
export const load: PageLoad = () => {
	if (!dev) error(404, 'Not found');
};
