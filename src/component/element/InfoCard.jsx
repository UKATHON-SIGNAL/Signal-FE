import './InfoCard.css';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BookmarkIcon from '../../assets/icon/info-card/BookmarkIcon.svg';
import IdentificationIcon from '../../assets/icon/info-card/IdentificationIcon.svg';
import PersonIcon from '../../assets/icon/info-card/PersonIcon.svg';
import { createBookmark, deleteBookmark } from '../../api/bookmarksApi';
import { ApiError } from '../../api/httpClient';
import { addSavedCard, isCardSaved, removeSavedCard } from '../../api/savedCardsStorage';

const AI_VERIFICATION_STATUS_LABELS = {
	PENDING: '검증 대기',
	IN_PROGRESS: '검증 중',
	PASSED: '검증완료',
	FAILED: '검증실패',
};

const INFO_CARD_PRESETS = {
	wide: {
		categoryLabel: '산업·기업',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		subtitle: 'AI 검토 상태',
		statusLabel: '검증 완료',
		badgeLabel: '결과 확인됨',
		dateLabel: '구매일',
		dateValue: '2026.07.19',
		priceLabel: '고정 판매가',
		priceValue: '₩29,000',
		actionLabel: '리서치 다시 보기',
		showDescription: false,
		showBookmark: false,
		showPurchaseCount: false,
	},
	medium: {
		categoryLabel: '산업·기업',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		description:
			'HBM4 시장의 공급사 경쟁 구도와 핵심 수혜 기업의 포지션을 심층 분석했습니다.',
		providerLabel: 'Insight Pro',
		statusLabel: '검증완료',
		periodLabel: '결과 기한 2026.07.19',
		sourceLabel: '참고 소스 28개',
		estimatedLabel: 'AI 추정가 범위',
		estimatedValue: '₩26,000~32,000',
		priceValue: '₩29,000',
		actionLabel: '전체 리서치 열람',
		showDescription: true,
		showBookmark: true,
		showPurchaseCount: false,
	},
	compact: {
		categoryLabel: '산업·기업',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		providerLabel: 'Insight Pro',
		purchaseCountLabel: '50명 구매',
		statusLabel: '검증완료',
		timeLabel: '2시간 전',
		priceValue: '₩29,000',
		actionLabel: '전체 리서치 열람',
		showDescription: false,
		showBookmark: true,
		showPurchaseCount: true,
		showAction: true,
	},
	xs: {
		categoryLabel: '산업·기업',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		providerLabel: 'Insight Pro',
		statusLabel: '검증완료',
		priceValue: '₩29,000',
		showDescription: false,
		showBookmark: true,
		showPurchaseCount: false,
		showAction: false,
	},
};

const SIZE_ALIASES = {
	lg: 'wide',
	large: 'wide',
	wide: 'wide',
	md: 'medium',
	medium: 'medium',
	default: 'medium',
	sm: 'compact',
	small: 'compact',
	compact: 'compact',
	xs: 'xs',
	extraSmall: 'xs',
	extra_small: 'xs',
};

function normalizeSize(size) {
	return SIZE_ALIASES[String(size || 'medium').toLowerCase()] || 'medium';
}

function formatCurrency(value) {
	if (typeof value !== 'number' || Number.isNaN(value)) {
		return null;
	}

	return `₩${new Intl.NumberFormat('ko-KR').format(value)}`;
}

function formatDateToDots(value) {
	if (!value) {
		return null;
	}

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return null;
	}

	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}.${month}.${day}`;
}

function formatRelativeDateLabel(value) {
	if (!value) {
		return null;
	}

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return null;
	}

	const now = new Date();
	const diffMs = now.getTime() - date.getTime();
	const diffMinutes = Math.floor(diffMs / (1000 * 60));

	if (diffMinutes < 1) {
		return '방금 전';
	}

	if (diffMinutes < 60) {
		return `${diffMinutes}분 전`;
	}

	const diffHours = Math.floor(diffMinutes / 60);
	if (diffHours < 24) {
		return `${diffHours}시간 전`;
	}

	const diffDays = Math.floor(diffHours / 24);
	if (diffDays < 7) {
		return `${diffDays}일 전`;
	}

	return formatDateToDots(value);
}

function mapCardToInfoCardProps(card) {
	if (!card || typeof card !== 'object') {
		return {};
	}

	const recommendedMin = formatCurrency(card.recommendedPriceMin);
	const recommendedMax = formatCurrency(card.recommendedPriceMax);
	const estimatedValue =
		recommendedMin && recommendedMax ? `${recommendedMin}~${recommendedMax}` : undefined;

	const publishedBase = card.publishedAt || card.createdAt;

	return {
		categoryLabel: card.categoryName || card.categoryLabel,
		title: card.title,
		description: card.summary || card.description,
		providerLabel: card.authorNickname || card.providerLabel,
		statusLabel:
			AI_VERIFICATION_STATUS_LABELS[card.aiVerificationStatus] ||
			card.aiVerificationStatus ||
			card.statusLabel,
		periodLabel: card.resultDueAt ? `결과 기한 ${formatDateToDots(card.resultDueAt)}` : undefined,
		sourceLabel:
			typeof card.sourceCount === 'number' ? `참고 소스 ${card.sourceCount}개` : undefined,
		estimatedValue,
		dateValue: formatDateToDots(card.purchasedAt || card.createdAt),
		priceValue: formatCurrency(card.salePrice) || card.priceValue,
		timeLabel: formatRelativeDateLabel(publishedBase),
		purchaseCountLabel:
			typeof card.purchaseCount === 'number' ? `${card.purchaseCount}명 구매` : undefined,
		actionLabel: card.hasFullAccess ? '전체 리서치 열람' : undefined,
	};
}

function InfoCard({
	size = 'medium',
	card,
	categoryLabel,
	title,
	subtitle,
	description,
	providerLabel,
	statusLabel,
	badgeLabel,
	periodLabel,
	sourceLabel,
	estimatedLabel,
	estimatedValue,
	dateLabel,
	dateValue,
	priceLabel,
	priceValue,
	timeLabel,
	purchaseCountLabel,
	actionLabel,
	showDescription,
	showBookmark,
	showPurchaseCount,
	className = '',
	onClick,
	onActionClick,
	onBookmarkToggle,
	actionDisabled = false,
}) {
	const navigate = useNavigate();
	const location = useLocation();
	const resolvedSize = normalizeSize(size);
	const preset = INFO_CARD_PRESETS[resolvedSize];
	const cardProps = mapCardToInfoCardProps(card);

	const resolvedCategoryLabel = categoryLabel ?? cardProps.categoryLabel ?? preset.categoryLabel;
	const resolvedTitle = title ?? cardProps.title ?? preset.title;
	const resolvedSubtitle = subtitle ?? preset.subtitle;
	const resolvedDescription = description ?? cardProps.description ?? preset.description;
	const resolvedProviderLabel = providerLabel ?? cardProps.providerLabel ?? preset.providerLabel;
	const resolvedStatusLabel = statusLabel ?? cardProps.statusLabel ?? preset.statusLabel;
	const resolvedBadgeLabel = badgeLabel ?? preset.badgeLabel;
	const resolvedPeriodLabel = periodLabel ?? cardProps.periodLabel ?? preset.periodLabel;
	const resolvedSourceLabel = sourceLabel ?? cardProps.sourceLabel ?? preset.sourceLabel;
	const resolvedEstimatedLabel = estimatedLabel ?? preset.estimatedLabel;
	const resolvedEstimatedValue = estimatedValue ?? cardProps.estimatedValue ?? preset.estimatedValue;
	const resolvedDateLabel = dateLabel ?? preset.dateLabel;
	const resolvedDateValue = dateValue ?? cardProps.dateValue ?? preset.dateValue;
	const resolvedPriceLabel = priceLabel ?? preset.priceLabel;
	const resolvedPriceValue = priceValue ?? cardProps.priceValue ?? preset.priceValue;
	const resolvedTimeLabel = timeLabel ?? cardProps.timeLabel ?? preset.timeLabel;
	const resolvedPurchaseCountLabel =
		purchaseCountLabel ?? cardProps.purchaseCountLabel ?? preset.purchaseCountLabel;
	const resolvedActionLabel = actionLabel ?? cardProps.actionLabel ?? preset.actionLabel;
	const shouldShowDescription = showDescription ?? preset.showDescription;
	const shouldShowBookmark = showBookmark ?? preset.showBookmark;
	const shouldShowPurchaseCount = showPurchaseCount ?? preset.showPurchaseCount;
	const shouldShowAction = preset.showAction ?? true;
	const isStatusPassed = (card?.aiVerificationStatus || '').toUpperCase() === 'PASSED';
	const cardId = card?.id;
	const viewerSearch = new URLSearchParams(location.search);
	const viewerId = viewerSearch.get('viewerId');
	const userIdFromQuery = viewerSearch.get('userId') || viewerSearch.get('viewerId');
	const parsedUserId = Number(userIdFromQuery || card?.userId);
	const bookmarkUserId = Number.isInteger(parsedUserId) && parsedUserId > 0 ? parsedUserId : null;
	const parsedCardId = Number(cardId);
	const bookmarkCardId = Number.isInteger(parsedCardId) && parsedCardId > 0 ? parsedCardId : null;
	const bookmarkTarget = useMemo(
		() => ({
			...(card && typeof card === 'object' ? card : {}),
			userId: bookmarkUserId,
			title: resolvedTitle,
			categoryName: resolvedCategoryLabel,
			authorNickname: resolvedProviderLabel,
			priceValue: resolvedPriceValue,
			statusLabel: resolvedStatusLabel,
		}),
		[card, resolvedTitle, resolvedCategoryLabel, resolvedProviderLabel, resolvedPriceValue, resolvedStatusLabel]
	);
	const [isBookmarked, setIsBookmarked] = useState(() => {
		if (typeof card?.bookmarked === 'boolean') {
			return card.bookmarked;
		}

		return isCardSaved(bookmarkTarget);
	});
	const [isBookmarkPending, setIsBookmarkPending] = useState(false);

	useEffect(() => {
		if (typeof card?.bookmarked === 'boolean') {
			setIsBookmarked(card.bookmarked);
			return;
		}

		setIsBookmarked(isCardSaved(bookmarkTarget));
	}, [card?.bookmarked, bookmarkTarget]);

	const handleActionClick = (event) => {
		event.stopPropagation();

		if (typeof onActionClick === 'function') {
			onActionClick(card);
			return;
		}

		if (!cardId) {
			return;
		}

		const nextSearch = viewerId ? `?viewerId=${encodeURIComponent(viewerId)}` : '';
		navigate(`/research-detail-page/${cardId}${nextSearch}`);
	};

	const handleBookmarkClick = async (event) => {
		event.stopPropagation();
		if (isBookmarkPending) {
			return;
		}

		const nextBookmarked = !isBookmarked;
		setIsBookmarked(nextBookmarked);
		setIsBookmarkPending(true);

		if (nextBookmarked) {
			addSavedCard(bookmarkTarget);

			if (bookmarkUserId && bookmarkCardId) {
				try {
					await createBookmark({ userId: bookmarkUserId, cardId: bookmarkCardId });
				} catch (error) {
					const isDuplicateError = error instanceof ApiError && error.status === 409;

					if (!isDuplicateError) {
						removeSavedCard(bookmarkTarget);
						setIsBookmarked(false);
					}
				} finally {
					setIsBookmarkPending(false);
				}
			} else {
				setIsBookmarkPending(false);
			}
		} else {
			removeSavedCard(bookmarkTarget);

			if (bookmarkUserId && bookmarkCardId) {
				try {
					await deleteBookmark({ userId: bookmarkUserId, cardId: bookmarkCardId });
				} catch (_error) {
					addSavedCard(bookmarkTarget);
					setIsBookmarked(true);
				} finally {
					setIsBookmarkPending(false);
				}
			} else {
				setIsBookmarkPending(false);
			}
		}

		if (typeof onBookmarkToggle === 'function') {
			onBookmarkToggle(nextBookmarked, card);
		}
	};

	return (
		<article className={`info-card info-card--${resolvedSize} ${className}`.trim()} onClick={onClick} data-size={resolvedSize}>
			<div className="info-card__header">
				<span className="info-card__category">{resolvedCategoryLabel}</span>
				{shouldShowBookmark ? (
					<button
						type="button"
						className={`info-card__bookmark${isBookmarked ? ' info-card__bookmark--active' : ''}`}
						onClick={handleBookmarkClick}
						aria-label={isBookmarked ? '북마크 해제' : '북마크 저장'}
						disabled={isBookmarkPending}
					>
						<img src={BookmarkIcon} alt="" />
					</button>
				) : null}
			</div>

			<div className="info-card__body">
				<div className="info-card__title-wrap">
					<h3 className="info-card__title">{resolvedTitle}</h3>
					{resolvedSubtitle ? <p className="info-card__subtitle">{resolvedSubtitle}</p> : null}
				</div>

				{shouldShowDescription ? <p className="info-card__description">{resolvedDescription}</p> : null}

				{resolvedSize === 'wide' ? (
					<>
						<div className="info-card__wide-meta">
							<div className="info-card__wide-meta-left">
								<p className="info-card__wide-meta-label">{resolvedDateLabel}</p>
								<p className="info-card__wide-meta-value">{resolvedDateValue}</p>
							</div>
							<div className="info-card__wide-meta-right">
								<p className="info-card__wide-meta-label">{resolvedPriceLabel}</p>
								<p className="info-card__wide-meta-value info-card__wide-meta-value--price">{resolvedPriceValue}</p>
							</div>
						</div>

						<div className="info-card__status-row">
							<span className="info-card__status">{resolvedStatusLabel}</span>
							<span className={`info-card__status${isStatusPassed ? ' info-card__status--success' : ''}`}>
								{resolvedBadgeLabel}
							</span>
						</div>
					</>
				) : null}

				{resolvedSize === 'medium' ? (
					<>
						<div className="info-card__meta-row">
							<div className="info-card__provider">
								<span className="info-card__provider-label">{resolvedProviderLabel}</span>
								<img className="info-card__provider-icon" src={IdentificationIcon} alt="" aria-hidden="true" />
							</div>
							<span className={`info-card__status${isStatusPassed ? ' info-card__status--success' : ''}`}>
								{resolvedStatusLabel}
							</span>
						</div>

						<div className="info-card__info-row">
							<span className="info-card__info-text">{resolvedPeriodLabel}</span>
							<span className="info-card__info-text">{resolvedSourceLabel}</span>
						</div>

						<div className="info-card__price-row">
							<div className="info-card__estimate">
								<p className="info-card__estimate-label">{resolvedEstimatedLabel}</p>
								<p className="info-card__estimate-value">{resolvedEstimatedValue}</p>
							</div>
							<p className="info-card__price">{resolvedPriceValue}</p>
						</div>
					</>
				) : null}

				{resolvedSize === 'compact' ? (
					<>
						<div className="info-card__meta-row info-card__meta-row--compact">
							<div className="info-card__provider">
								<span className="info-card__provider-label">{resolvedProviderLabel}</span>
								<img className="info-card__provider-icon" src={IdentificationIcon} alt="" aria-hidden="true" />
								{shouldShowPurchaseCount ? (
									<span className="info-card__purchase-count">
										<img src={PersonIcon} alt="" aria-hidden="true" />
										{resolvedPurchaseCountLabel}
									</span>
								) : null}
							</div>
							<span className={`info-card__status${isStatusPassed ? ' info-card__status--success' : ''}`}>
								{resolvedStatusLabel}
							</span>
						</div>

						<div className="info-card__info-row info-card__info-row--compact">
							<span className="info-card__info-text">{resolvedTimeLabel}</span>
							<p className="info-card__price">{resolvedPriceValue}</p>
						</div>
					</>
				) : null}

				{resolvedSize === 'xs' ? (
					<>
						<div className="info-card__xs-divider" aria-hidden="true" />

						<div className="info-card__xs-row">
							<div className="info-card__provider info-card__provider--xs">
								<span className="info-card__provider-label">{resolvedProviderLabel}</span>
							</div>
							<p className="info-card__price info-card__price--xs">{resolvedPriceValue}</p>
						</div>
					</>
				) : null}

				{shouldShowAction ? (
					<button
						type="button"
						className="info-card__action"
						onClick={handleActionClick}
						disabled={actionDisabled}
					>
						{resolvedActionLabel}
					</button>
				) : null}
			</div>
		</article>
	);
}

export default InfoCard;
export { INFO_CARD_PRESETS, normalizeSize };
