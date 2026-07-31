import './AIRecommendCard.css';
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Twinkle2Icon from '../../assets/icon/Twinkle2Icon.svg';
import { getRecommendedCards } from '../../api/cardsApi';
import { getApiErrorMessage } from '../../api/httpClient';

const CARD_PALETTES = [
	{ thumbnailColor: '#2d47db', categoryBackground: '#e7edff', categoryColor: '#1e3fe0' },
	{ thumbnailColor: '#6d3fd6', categoryBackground: '#fdeee0', categoryColor: '#c2660a' },
	{ thumbnailColor: '#33aca4', categoryBackground: '#efeaf9', categoryColor: '#6d3fd6' },
	{ thumbnailColor: '#f05b6b', categoryBackground: '#ffe7ea', categoryColor: '#d73c50' },
	{ thumbnailColor: '#1d9c73', categoryBackground: '#e6f7ef', categoryColor: '#127150' },
];

function formatPrice(value) {
	if (typeof value === 'number' && Number.isFinite(value)) {
		return `₩${new Intl.NumberFormat('ko-KR').format(value)}`;
	}

	if (typeof value === 'string' && value.trim()) {
		return value;
	}

	return '-';
}

function resolveUserId(searchParams, userId) {
	if (userId !== undefined && userId !== null && `${userId}`.trim()) {
		return userId;
	}

	return searchParams.get('userId') || searchParams.get('viewerId');
}

function mapRecommendedCard(item, index) {
	const palette = CARD_PALETTES[index % CARD_PALETTES.length];

	return {
		id: item?.id ?? `${index}-${item?.title ?? 'recommended-card'}`,
		title: item?.title ?? '제목 없음',
		category: item?.categoryName ?? item?.category ?? '카테고리 없음',
		price: formatPrice(item?.salePrice ?? item?.price),
		thumbnailColor: palette.thumbnailColor,
		categoryBackground: palette.categoryBackground,
		categoryColor: palette.categoryColor,
	};
}

function AIRecommendCard({
	className = '',
	items,
	userId,
	limit = 3,
	onItemClick,
	onViewAll,
	onManageRecommend,
}) {
	const location = useLocation();
	const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
	const resolvedUserId = resolveUserId(searchParams, userId);
	const [recommendedItems, setRecommendedItems] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');

	useEffect(() => {
		if (items !== undefined) {
			setRecommendedItems([]);
			setErrorMessage('');
			setIsLoading(false);
			return undefined;
		}

		const controller = new AbortController();

		async function fetchRecommendedCards() {
			if (!resolvedUserId) {
				setRecommendedItems([]);
				setErrorMessage('추천 카드 조회를 위해 userId가 필요합니다.');
				setIsLoading(false);
				return;
			}

			setIsLoading(true);
			setErrorMessage('');

			try {
				const response = await getRecommendedCards(resolvedUserId, limit, {
					signal: controller.signal,
				});

				setRecommendedItems(Array.isArray(response) ? response : []);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setRecommendedItems([]);
				setErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsLoading(false);
			}
		}

		fetchRecommendedCards();

		return () => {
			controller.abort();
		};
	}, [items, limit, resolvedUserId]);

	const sourceItems = items ?? recommendedItems;
	const resolvedItems = sourceItems.map(mapRecommendedCard);
	const shouldShowEmptyState = !isLoading && !errorMessage && !resolvedItems.length;

	return (
		<section className={`ai-recommend-card ${className}`.trim()} aria-label="AI 추천 카드">
			<header className="ai-recommend-card__header">
				<div className="ai-recommend-card__title-wrap">
					<img className="ai-recommend-card__title-icon" src={Twinkle2Icon} alt="" aria-hidden="true" />
					<h3 className="ai-recommend-card__title">AI 추천 카드</h3>
				</div>

				<button type="button" className="ai-recommend-card__view-all" onClick={onViewAll}>
					전체 보기 →
				</button>
			</header>

			{isLoading ? <p className="ai-recommend-card__state">추천 카드를 불러오는 중입니다...</p> : null}
			{!isLoading && errorMessage ? <p className="ai-recommend-card__state">{errorMessage}</p> : null}
			{shouldShowEmptyState ? <p className="ai-recommend-card__state">표시할 추천 카드가 없습니다.</p> : null}

			{resolvedItems.length ? (
				<ul className="ai-recommend-card__list">
					{resolvedItems.map((item) => (
						<li key={item.id} className="ai-recommend-card__item-wrap">
							<button
								type="button"
								className="ai-recommend-card__item"
								onClick={() => onItemClick?.(item)}
							>
								<span
									className="ai-recommend-card__thumbnail"
									aria-hidden="true"
									style={{ backgroundColor: item.thumbnailColor }}
								/>

								<span className="ai-recommend-card__item-main">
									<strong className="ai-recommend-card__item-title">{item.title}</strong>
									<span className="ai-recommend-card__item-meta">
										<span
											className="ai-recommend-card__category"
											style={{
												backgroundColor: item.categoryBackground,
												color: item.categoryColor,
											}}
										>
											{item.category}
										</span>
										<span className="ai-recommend-card__price">{item.price}</span>
									</span>
								</span>
							</button>
						</li>
					))}
				</ul>
			) : null}

			<button type="button" className="ai-recommend-card__manage" onClick={onManageRecommend}>
				+ 추천 설정 관리
			</button>
		</section>
	);
}

export default AIRecommendCard;
