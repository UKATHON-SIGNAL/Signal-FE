import { apiClient } from './httpClient';

export async function getUserInterests(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/interests`, options);
}

export async function addUserInterest(userId, topicId, options = {}) {
	return apiClient.post(`/api/users/${userId}/interests`, { topicId }, options);
}

export async function deleteUserInterest(userId, topicId, options = {}) {
	return apiClient.delete(`/api/users/${userId}/interests/${topicId}`, options);
}