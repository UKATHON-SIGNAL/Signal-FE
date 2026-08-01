const SAVED_CARDS_STORAGE_KEY = 'signal.savedCards.v1';
const SAVED_CARDS_UPDATED_EVENT = 'signal:saved-cards-updated';

function toNumberOrNull(value) {
	if (typeof value === 'number' && Number.isFinite(value)) {
		return value;
	}

	if (typeof value === 'string') {
		const numeric = Number(value.replace(/[^0-9.-]/g, ''));
		return Number.isFinite(numeric) ? numeric : null;
	}

	return null;
}

function getCardKey(card) {
	if (!card || typeof card !== 'object') {
		return null;
	}

	if (card.id !== undefined && card.id !== null && String(card.id).trim() !== '') {
		return `id:${card.id}`;
	}

	const title = String(card.title || '').trim();
	const provider = String(card.authorNickname || card.providerLabel || '').trim();
	if (!title) {
		return null;
	}

	return `title:${title}|provider:${provider}`;
}

function emitSavedCardsUpdated() {
	if (typeof window === 'undefined') {
		return;
	}

	window.dispatchEvent(new Event(SAVED_CARDS_UPDATED_EVENT));
}

function readSavedCardsUnsafe() {
	if (typeof window === 'undefined') {
		return [];
	}

	try {
		const raw = window.localStorage.getItem(SAVED_CARDS_STORAGE_KEY);
		if (!raw) {
			return [];
		}

		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch (_error) {
		return [];
	}
}

function writeSavedCards(cards) {
	if (typeof window === 'undefined') {
		return;
	}

	window.localStorage.setItem(SAVED_CARDS_STORAGE_KEY, JSON.stringify(cards));
	emitSavedCardsUpdated();
}

function normalizeSavedCard(card) {
	if (!card || typeof card !== 'object') {
		return null;
	}

	const key = getCardKey(card);
	if (!key) {
		return null;
	}

	const salePrice = toNumberOrNull(card.salePrice);
	const userIdNumeric = toNumberOrNull(card.userId);
	const userId = Number.isInteger(userIdNumeric) && userIdNumeric > 0 ? userIdNumeric : null;

	return {
		id: card.id ?? null,
		userId,
		title: card.title || '',
		categoryName: card.categoryName || card.categoryLabel || '',
		authorNickname: card.authorNickname || card.providerLabel || '',
		salePrice,
		priceValue: card.priceValue || null,
		aiVerificationStatus: card.aiVerificationStatus || null,
		statusLabel: card.statusLabel || null,
		summary: card.summary || card.description || null,
		bookmarked: true,
		savedAt: card.savedAt || new Date().toISOString(),
		bookmarkKey: key,
	};
}

export function getSavedCards() {
	return readSavedCardsUnsafe()
		.filter((card) => getCardKey(card))
		.sort((a, b) => {
			const aTime = new Date(a.savedAt || 0).getTime();
			const bTime = new Date(b.savedAt || 0).getTime();
			return bTime - aTime;
		});
}

export function isCardSaved(card) {
	const key = getCardKey(card);
	if (!key) {
		return false;
	}

	return getSavedCards().some((savedCard) => getCardKey(savedCard) === key);
}

export function addSavedCard(card) {
	const normalized = normalizeSavedCard(card);
	if (!normalized) {
		return getSavedCards();
	}

	const key = getCardKey(normalized);
	const previous = getSavedCards();
	const filtered = previous.filter((savedCard) => getCardKey(savedCard) !== key);
	const next = [normalized, ...filtered];
	writeSavedCards(next);
	return next;
}

export function removeSavedCard(card) {
	const key = getCardKey(card);
	if (!key) {
		return getSavedCards();
	}

	const previous = getSavedCards();
	const next = previous.filter((savedCard) => getCardKey(savedCard) !== key);
	writeSavedCards(next);
	return next;
}

export function subscribeSavedCards(listener) {
	if (typeof window === 'undefined' || typeof listener !== 'function') {
		return () => {};
	}

	const handleStorage = (event) => {
		if (event.key && event.key !== SAVED_CARDS_STORAGE_KEY) {
			return;
		}

		listener(getSavedCards());
	};

	const handleLocalEvent = () => {
		listener(getSavedCards());
	};

	window.addEventListener('storage', handleStorage);
	window.addEventListener(SAVED_CARDS_UPDATED_EVENT, handleLocalEvent);

	return () => {
		window.removeEventListener('storage', handleStorage);
		window.removeEventListener(SAVED_CARDS_UPDATED_EVENT, handleLocalEvent);
	};
}
