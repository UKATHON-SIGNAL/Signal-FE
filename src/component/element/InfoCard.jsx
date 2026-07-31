import './InfoCard.css';
import { useNavigate } from 'react-router-dom';
import BookmarkIcon from '../../assets/icon/info-card/BookmarkIcon.svg';
import IdentificationIcon from '../../assets/icon/info-card/IdentificationIcon.svg';
import PersonIcon from '../../assets/icon/info-card/PersonIcon.svg';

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

function InfoCard({
	size = 'medium',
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
}) {
	const navigate = useNavigate();
	const resolvedSize = normalizeSize(size);
	const preset = INFO_CARD_PRESETS[resolvedSize];

	const resolvedCategoryLabel = categoryLabel ?? preset.categoryLabel;
	const resolvedTitle = title ?? preset.title;
	const resolvedSubtitle = subtitle ?? preset.subtitle;
	const resolvedDescription = description ?? preset.description;
	const resolvedProviderLabel = providerLabel ?? preset.providerLabel;
	const resolvedStatusLabel = statusLabel ?? preset.statusLabel;
	const resolvedBadgeLabel = badgeLabel ?? preset.badgeLabel;
	const resolvedPeriodLabel = periodLabel ?? preset.periodLabel;
	const resolvedSourceLabel = sourceLabel ?? preset.sourceLabel;
	const resolvedEstimatedLabel = estimatedLabel ?? preset.estimatedLabel;
	const resolvedEstimatedValue = estimatedValue ?? preset.estimatedValue;
	const resolvedDateLabel = dateLabel ?? preset.dateLabel;
	const resolvedDateValue = dateValue ?? preset.dateValue;
	const resolvedPriceLabel = priceLabel ?? preset.priceLabel;
	const resolvedPriceValue = priceValue ?? preset.priceValue;
	const resolvedTimeLabel = timeLabel ?? preset.timeLabel;
	const resolvedPurchaseCountLabel = purchaseCountLabel ?? preset.purchaseCountLabel;
	const resolvedActionLabel = actionLabel ?? preset.actionLabel;
	const shouldShowDescription = showDescription ?? preset.showDescription;
	const shouldShowBookmark = showBookmark ?? preset.showBookmark;
	const shouldShowPurchaseCount = showPurchaseCount ?? preset.showPurchaseCount;
	const shouldShowAction = preset.showAction ?? true;

	const handleActionClick = (event) => {
		event.stopPropagation();
		navigate('/research-detail-page');
	};

	return (
		<article className={`info-card info-card--${resolvedSize} ${className}`.trim()} onClick={onClick} data-size={resolvedSize}>
			<div className="info-card__header">
				<span className="info-card__category">{resolvedCategoryLabel}</span>
				{shouldShowBookmark ? (
					<span className="info-card__bookmark" aria-hidden="true">
						<img src={BookmarkIcon} alt="" />
					</span>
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
							<span className="info-card__status info-card__status--success">{resolvedBadgeLabel}</span>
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
							<span className="info-card__status info-card__status--success">{resolvedStatusLabel}</span>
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
							<span className="info-card__status info-card__status--success">{resolvedStatusLabel}</span>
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
					<button type="button" className="info-card__action" onClick={handleActionClick}>
						{resolvedActionLabel}
					</button>
				) : null}
			</div>
		</article>
	);
}

export default InfoCard;
export { INFO_CARD_PRESETS, normalizeSize };
