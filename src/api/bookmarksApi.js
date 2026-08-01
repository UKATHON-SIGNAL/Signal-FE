import { apiClient } from './httpClient';

export async function createBookmark(body, options = {}) {
	return apiClient.post('/api/bookmarks', body, options);
}

export async function deleteBookmark({ userId, cardId }, options = {}) {
	return apiClient.delete('/api/bookmarks', {
		...options,
		query: {
			userId,
			cardId,
		},
	});
}
