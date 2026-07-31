import { apiClient } from './httpClient';

export async function getHomeSummary(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/home-summary`, options);
}

export async function getTodayBriefing(options = {}) {
	return apiClient.get('/api/briefing/today', options);
}