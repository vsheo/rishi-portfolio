import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	GITHUB_TOKEN: {
		// Optional: without it the build uses the public API limit of 60 requests an hour.
		schema: (value) => value || undefined,
		description: 'GitHub token for the language stats, read at build time.'
	}
});
