import './RecentlyUpdate.css';

const DEFAULT_UPDATES = [
	{
		id: 'hbm4-competition',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		provider: 'Insight Pro',
		description: '결과가 업데이트되었습니다.',
	},
	{
		id: 'ai-agent-market',
		title: 'AI 에이전트 시장 규모 전망과 핵심 플레이어',
		provider: 'Tech Horizon',
		description: '결과가 업데이트되었습니다.',
	},
	{
		id: 'fx-impact',
		title: '원/달러 환율 전망과 수출 기업 영향 분석',
		provider: 'FX Research',
		description: '결과가 업데이트되었습니다.',
	},
	{
		id: 'ev-battery-margin',
		title: '전기차 배터리 원가 구조와 수익성 민감도 분석',
		provider: 'Battery Insight',
		description: '결과가 업데이트되었습니다.',
	},
];

function RecentlyUpdate({
	title = '최근 업데이트',
	viewAllLabel = '전체 보기',
	updates = DEFAULT_UPDATES,
	onViewAllClick,
	onItemClick,
	className = '',
}) {
	return (
		<section className={`recently-update ${className}`.trim()} aria-label="최근 업데이트">
			<header className="recently-update__header">
				<h2 className="recently-update__title">{title}</h2>
				<button type="button" className="recently-update__view-all" onClick={onViewAllClick}>
					{viewAllLabel} <span aria-hidden="true">&rarr;</span>
				</button>
			</header>

			<ul className="recently-update__list">
				{updates.map((item) => (
					<li key={item.id} className="recently-update__item">
						<button
							type="button"
							className="recently-update__item-button"
							onClick={() => onItemClick?.(item)}
						>
							<p className="recently-update__item-title">{item.title}</p>
							<p className="recently-update__item-meta">
								{item.provider} <span className="recently-update__dot">&middot;</span> {item.description}
							</p>
						</button>
					</li>
				))}
			</ul>
		</section>
	);
}

export default RecentlyUpdate;
