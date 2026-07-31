import { apiClient } from './httpClient';

export async function getTopics({ categoryId } = {}, options = {}) {
	return apiClient.get('/api/topics', {
		...options,
		query: {
			categoryId,
		},
	});
}
