import type { Handle } from '@sveltejs/kit';

/**
 * @todo
 * @returns
 */
function getLanguage() {
	return 'en';
}

export const handle: Handle = ({ event, resolve }) => {
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', getLanguage(/* event */))
	});
};
