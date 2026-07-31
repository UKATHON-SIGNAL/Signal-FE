import './TitleCard.css';

const DEFAULT_META_ITEMS = [
	{ id: 'deadline', label: '결과 기한', value: '2026.09.18' },
	{ id: 'source', label: '참고 소스', value: '34개' },
	{ id: 'price-range', label: 'AI 추천가 범위', value: '₩22,000 ~ ₩28,000' },
];

function TitleCard({
	className = '',
	category = '거시·경제',
	title = '미국 금리 사이클 전환과 자산 배분 전략',
	provider = 'Macro Lab',
	status = '검증완료',
	completionBadge = '',
	publishedDate = '2026.07.21',
	metaItems = DEFAULT_META_ITEMS,
}) {
	return (
		<section className={`title-card ${className}`.trim()} aria-label="리서치 타이틀 카드">
			<div className="title-card__top-row">
				<span className="title-card__category">{category}</span>
				{completionBadge ? <span className="title-card__completion-badge">{completionBadge}</span> : null}
			</div>

			<h1 className="title-card__title">{title}</h1>

			<div className="title-card__meta-header">
				<div className="title-card__provider-wrap">
					<span className="title-card__provider-initial" aria-hidden="true">
						M
					</span>
					<strong className="title-card__provider-name">{provider}</strong>
					{status ? <span className="title-card__status">{status}</span> : null}
				</div>

				<p className="title-card__published-date">발행일 {publishedDate}</p>
			</div>

			<ul className="title-card__meta-list" aria-label="리서치 정보">
				{metaItems.map((item) => (
					<li key={item.id} className="title-card__meta-item">
						<span className="title-card__meta-label">{item.label}</span>
						<strong className="title-card__meta-value">{item.value}</strong>
					</li>
				))}
			</ul>
		</section>
	);
}

export default TitleCard;
