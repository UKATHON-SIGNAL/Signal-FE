import './AIExamCard.css';
import TwinkleIcon from '../../assets/icon/TwinkleIcon.svg';

const DEFAULT_ITEMS = [
	{
		id: 'evidence',
		title: '근거 연결성',
		description: '주장과 근거의 논리적 연결이 우수합니다.',
		tone: 'positive',
	},
	{
		id: 'missing',
		title: '누락 변수',
		description: '글로벌 지정학 리스크 반영이 보완되면 좋습니다.',
		tone: 'warning',
	},
	{
		id: 'counter',
		title: '반대 논리',
		description: '인플레이션 재반등 시 유지 가능성을 검토하세요.',
		tone: 'danger',
	},
];

function AIExamCard({
	className = '',
	title = 'AI 검토 결과',
	criteriaText = '검토 기준 보기',
	priceLabel = 'AI 추천가 범위',
	priceRange = '₩22,000 ~ ₩28,000',
	items = DEFAULT_ITEMS,
	onCriteriaClick,
}) {
	return (
		<section className={`ai-exam-card ${className}`.trim()} aria-label="AI 검토 결과">
			<header className="ai-exam-card__header">
				<div className="ai-exam-card__title-wrap">
					<img className="ai-exam-card__title-icon" src={TwinkleIcon} alt="" aria-hidden="true" />
					<h3 className="ai-exam-card__title">{title}</h3>
				</div>

				<button type="button" className="ai-exam-card__criteria" onClick={onCriteriaClick}>
					{criteriaText} <span aria-hidden="true">&rarr;</span>
				</button>
			</header>

			<p className="ai-exam-card__price-label">{priceLabel}</p>
			<p className="ai-exam-card__price-range">{priceRange}</p>

			<ul className="ai-exam-card__list" aria-label="AI 검토 상세 항목">
				{items.map((item) => (
					<li key={item.id} className="ai-exam-card__item">
						<span className={`ai-exam-card__dot ai-exam-card__dot--${item.tone}`} aria-hidden="true" />

						<div className="ai-exam-card__item-content">
							<p className="ai-exam-card__item-title">{item.title}</p>
							<p className="ai-exam-card__item-description">{item.description}</p>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}

export default AIExamCard;
