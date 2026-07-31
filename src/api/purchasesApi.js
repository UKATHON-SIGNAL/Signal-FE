import { apiClient } from './httpClient';

export async function createPurchase(body, options = {}) {
	return apiClient.post('/api/purchases', body, options);
}

export async function getMyPurchaseSummary(userId, options = {}) {
	return apiClient.get(`/api/users/${userId}/my-purchases/summary`, options);
}

export async function confirmPurchaseResult(purchaseId, options = {}) {
	return apiClient.post(`/api/purchases/${purchaseId}/confirm-result`, undefined, options);
}