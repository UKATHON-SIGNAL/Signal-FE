import { apiClient } from './httpClient';

export async function getUserProfile(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}`, options);
}
