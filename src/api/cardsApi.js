import { apiClient } from './httpClient';

export const CARD_STATUS = {
	DRAFT: 'DRAFT',
	AI_REVIEWING: 'AI_REVIEWING',
	AI_REVIEW_FAILED: 'AI_REVIEW_FAILED',
	PRICE_SETTING: 'PRICE_SETTING',
	PUBLISHED: 'PUBLISHED',
	RESULT_PENDING: 'RESULT_PENDING',
	RESULT_REVIEWING: 'RESULT_REVIEWING',
	COMPLETED: 'COMPLETED',
	REJECTED: 'REJECTED',
};

export const CARD_SORT = {
	LATEST: 'LATEST',
	PRICE_ASC: 'PRICE_ASC',
	PRICE_DESC: 'PRICE_DESC',
	RESULT_DUE_SOON: 'RESULT_DUE_SOON',
};

export const AI_VERIFICATION_STATUS = {
	PENDING: 'PENDING',
	IN_PROGRESS: 'IN_PROGRESS',
	PASSED: 'PASSED',
	FAILED: 'FAILED',
};

export async function getCards(params = {}, options = {}) {
	return apiClient.get('/api/cards', { ...options, query: params });
}

export async function getCardById(cardId, params = {}, options = {}) {
	return apiClient.get(`/api/cards/${cardId}`, { ...options, query: params });
}

export async function getRecommendedCards(userId, limit = 3, options = {}) {
	return apiClient.get('/api/cards/recommended', {
		...options,
		query: {
			userId,
			limit,
		},
	});
}
