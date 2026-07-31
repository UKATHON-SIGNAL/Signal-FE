import './ConditionCard.css';

const DEFAULT_SOURCE_LINKS = [
	{
		id: 'federalreserve',
		label: 'federalreserve.gov/newsevents/pressreleases.htm',
		href: 'https://www.federalreserve.gov/newsevents/pressreleases.htm',
	},
	{
		id: 'bls',
		label: 'bls.gov/news.release/pdf/cpi.pdf',
		href: 'https://www.bls.gov/news.release/pdf/cpi.pdf',
	},
];

function ConditionCard({
	className = '',
	title = '정량 판정 조건 · 반증 조건',
	successLabel = '참(성공) 조건',
	successText = 'FOMC 종료 직후 발표되는 정책금리 상단이 현행(5.50%) 대비 0.25%p 낮을 경우',
	failureLabel = '거짓(실패) 조건',
	failureText = '정책금리 상단이 현행과 동일하거나 0.25%p 이상 높을 경우',
	sourceLabel = '출처',
	sourceLinks = DEFAULT_SOURCE_LINKS,
}) {
	return (
		<section
			className={`condition-card ${className}`.trim()}
			aria-label="정량 판정 조건과 반증 조건"
			data-node-id="87:1272"
		>
			<h2 className="condition-card__title">{title}</h2>

			<div className="condition-card__block">
				<p className="condition-card__label condition-card__label--success">{successLabel}</p>
				<p className="condition-card__text">{successText}</p>
			</div>

			<div className="condition-card__block">
				<p className="condition-card__label condition-card__label--failure">{failureLabel}</p>
				<p className="condition-card__text">{failureText}</p>
			</div>

			<div className="condition-card__sources" aria-label="출처 링크">
				<p className="condition-card__source-label">{sourceLabel}</p>
				<ul className="condition-card__source-list">
					{sourceLinks.map((link) => (
						<li key={link.id} className="condition-card__source-item">
							<span className="condition-card__source-icon" aria-hidden="true" />
							<a className="condition-card__source-link" href={link.href} target="_blank" rel="noreferrer">
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

export default ConditionCard;
