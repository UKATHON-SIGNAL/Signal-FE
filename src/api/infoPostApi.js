import { apiClient } from './httpClient';

// 실제 엔드포인트 경로는 백엔드 명세에 맞게 이 객체만 수정하면 됩니다.
const INFO_POST_ENDPOINTS = {
	createDraft: '/api/cards',
	updatePrice: '/api/cards',
	uploadFile: '/api/v1/files/upload',
};

export async function createCardDraft(payload) {
	return apiClient.post(INFO_POST_ENDPOINTS.createDraft, payload);
}

export async function startAiReview(cardId) {
	return apiClient.post(`/api/cards/${cardId}/ai-review`);
}

export async function updateCardPrice(cardId, salePrice) {
	return apiClient.put(`${INFO_POST_ENDPOINTS.updatePrice}/${cardId}/price`, { salePrice });
}

export async function publishCard(cardId) {
	return apiClient.post(`/api/cards/${cardId}/publish`);
}

export async function uploadAttachment(file) {
	const formData = new FormData();
	formData.append('file', file);

	return apiClient.post(INFO_POST_ENDPOINTS.uploadFile, formData);
}

export async function uploadAttachments(files = []) {
	if (!files.length) {
		return [];
	}

	const uploaded = await Promise.all(files.map((file) => uploadAttachment(file)));
	return uploaded;
}
