import { apiClient } from './httpClient';

export async function getCreatorProfile(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/creator-profile`, options);
}