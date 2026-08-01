import { apiClient } from './httpClient';

export async function getCategories(options = {}) {
	return apiClient.get('/api/categories', options);
}
