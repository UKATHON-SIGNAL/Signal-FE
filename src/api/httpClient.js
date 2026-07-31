import { API_BASE_URL, API_TIMEOUT_MS } from './config';

export class ApiError extends Error {
	constructor(message, { status = 0, data = null } = {}) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
		this.data = data;
	}
}

function buildUrl(path, query) {
	const normalizedPath = path.startsWith('/') ? path : `/${path}`;
	const url = new URL(`${API_BASE_URL}${normalizedPath}`);

	if (query && typeof query === 'object') {
		Object.entries(query).forEach(([key, value]) => {
			if (value === undefined || value === null || value === '') {
				return;
			}

			url.searchParams.append(key, String(value));
		});
	}

	return url.toString();
}

async function parseResponseBody(response) {
	const contentType = response.headers.get('content-type') || '';

	if (contentType.includes('application/json')) {
		return response.json();
	}

	const text = await response.text();
	return text || null;
}

export function getApiErrorMessage(error) {
	if (error instanceof ApiError) {
		if (typeof error.data === 'string' && error.data.trim()) {
			return error.data;
		}

		if (error.data && typeof error.data === 'object') {
			if (typeof error.data.message === 'string' && error.data.message.trim()) {
				return error.data.message;
			}

			if (typeof error.data.error === 'string' && error.data.error.trim()) {
				return error.data.error;
			}
		}
	}

	if (error instanceof Error) {
		return error.message;
	}

	return '요청 처리 중 알 수 없는 오류가 발생했습니다.';
}

export async function request(path, options = {}) {
	const {
		method = 'GET',
		query,
		body,
		headers = {},
		signal,
		timeoutMs = API_TIMEOUT_MS,
	} = options;

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

	if (signal) {
		signal.addEventListener('abort', () => controller.abort(), { once: true });
	}

	const isFormData = body instanceof FormData;
	const requestHeaders = {
		Accept: 'application/json',
		...headers,
	};

	if (!isFormData && body !== undefined && body !== null && !requestHeaders['Content-Type']) {
		requestHeaders['Content-Type'] = 'application/json';
	}

	const requestBody = body === undefined || body === null ? undefined : isFormData ? body : JSON.stringify(body);

	try {
		const response = await fetch(buildUrl(path, query), {
			method,
			headers: requestHeaders,
			body: requestBody,
			signal: controller.signal,
		});

		const responseData = await parseResponseBody(response);

		if (!response.ok) {
			throw new ApiError(`API 요청 실패 (${response.status})`, {
				status: response.status,
				data: responseData,
			});
		}

		return responseData;
	} catch (error) {
		if (error.name === 'AbortError') {
			throw new ApiError('요청 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요.');
		}

		throw error;
	} finally {
		clearTimeout(timeoutId);
	}
}

export const apiClient = {
	get: (path, options = {}) => request(path, { ...options, method: 'GET' }),
	post: (path, body, options = {}) => request(path, { ...options, method: 'POST', body }),
	put: (path, body, options = {}) => request(path, { ...options, method: 'PUT', body }),
	patch: (path, body, options = {}) => request(path, { ...options, method: 'PATCH', body }),
	delete: (path, options = {}) => request(path, { ...options, method: 'DELETE' }),
};
