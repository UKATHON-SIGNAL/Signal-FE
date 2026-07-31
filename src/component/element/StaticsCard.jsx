import './StaticsCard.css';
import purchasedResearchIcon from '../../assets/icon/statics-card/PurchasedResearchIcon.svg';
import weeklyResultIcon from '../../assets/icon/statics-card/WeeklyResultIcon.svg';
import postedCardIcon from '../../assets/icon/statics-card/PostedCardIcon.svg';
import savedCardIcon from '../../assets/icon/statics-card/SavedCardIcon.svg';

const CARD_PRESETS = {
	purchasedResearch: {
		title: '구매한 리서치',
		count: 12,
		unit: '건',
		description: '최근 구매 2026.07.19',
		icon: purchasedResearchIcon,
		iconBackground: '#2f66da',
	},
	weeklyResult: {
		title: '이번 주 결과 확인',
		count: 4,
		unit: '건',
		description: '작성자 성과 업데이트',
		icon: weeklyResultIcon,
		iconBackground: '#16a34a',
	},
	postedCard: {
		title: '발행한 카드',
		count: 3,
		unit: '건',
		description: '검토 진행 중 1건',
		icon: postedCardIcon,
		iconBackground: '#6d3dd7',
	},
	savedCard: {
		title: '저장한 카드',
		count: 27,
		unit: '건',
		description: '관심 주제 6개',
		icon: savedCardIcon,
		iconBackground: '#2aa8ab',
	},
};

function StaticsCard({
	variant = 'purchasedResearch',
	title,
	count,
	unit,
	description,
	icon,
	iconBackground,
	className = '',
	onClick,
}) {
	const preset = CARD_PRESETS[variant] || CARD_PRESETS.purchasedResearch;

	const resolvedTitle = title ?? preset.title;
	const resolvedCount = count ?? preset.count;
	const resolvedUnit = unit ?? preset.unit;
	const resolvedDescription = description ?? preset.description;
	const resolvedIcon = icon ?? preset.icon;
	const resolvedIconBackground = iconBackground ?? preset.iconBackground;

	return (
		<button
			type="button"
			className={`statics-card ${className}`.trim()}
			onClick={onClick}
			style={{ '--statics-icon-bg': resolvedIconBackground }}
		>
			<div className="statics-card__icon-wrap" aria-hidden="true">
				<img className="statics-card__icon" src={resolvedIcon} alt="" />
			</div>

			<div className="statics-card__content">
				<p className="statics-card__title">{resolvedTitle}</p>
				<p className="statics-card__count-row">
					<span className="statics-card__count">{resolvedCount}</span>
					<span className="statics-card__unit">{resolvedUnit}</span>
				</p>
				<p className="statics-card__description">{resolvedDescription}</p>
			</div>

			<span className="statics-card__arrow" aria-hidden="true">
				›
			</span>
		</button>
	);
}

export default StaticsCard;
export { CARD_PRESETS };
