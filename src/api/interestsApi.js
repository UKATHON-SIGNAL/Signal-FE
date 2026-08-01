import { apiClient } from './httpClient';

export async function getUserInterests(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/interests`, options);
}

export async function addUserInterest(userId, categoryId, options = {}) {
	return apiClient.post(`/api/users/${userId}/interests`, { categoryId }, options);
}

export async function deleteUserInterest(userId, categoryId, options = {}) {
	return apiClient.delete(`/api/users/${userId}/interests/${categoryId}`, options);
}