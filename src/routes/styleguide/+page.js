import { dev } from '$app/env';
import { error } from '@sveltejs/kit';

/** Development-only route: responds with 404 in production builds. */
export function load() {
	if (!dev) error(404, 'Not found');
}
