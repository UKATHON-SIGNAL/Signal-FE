import { apiClient } from './httpClient';

export async function createPurchase(body, options = {}) {
	return apiClient.post('/api/purchases', body, options);
}

export async function getMyPurchaseSummary(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/my-purchases/summary`, options);
}

export async function getMyPurchases(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/my-purchases`, options);
}

export async function getMyPurchaseRecentUpdates(userId, { limit = 5, ...options } = {}) {
	return apiClient.get(`/api/users/${userId}/my-purchases/recent-updates`, {
		...options,
		query: {
			limit,
		},
	});
}

export async function confirmPurchaseResult(purchaseId, options = {}) {
	return apiClient.post(`/api/purchases/${purchaseId}/confirm-result`, undefined, options);
}