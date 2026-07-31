import './AIRecommendCard.css';
import Twinkle2Icon from '../../assets/icon/Twinkle2Icon.svg';

const RECOMMEND_ITEMS = [
	{
		id: 'semiconductor-demand-recovery',
		title: '반도체 장비 수요 회복 신호',
		category: '산업·기업',
		price: '₩27,000',
		thumbnailColor: '#2d47db',
		categoryBackground: '#e7edff',
		categoryColor: '#1e3fe0',
	},
	{
		id: 'disinflation-market-impact',
		title: '디스인플레이션 지속 가능성과 시장 영향',
		category: '거시·경제',
		price: '₩21,000',
		thumbnailColor: '#6d3fd6',
		categoryBackground: '#fdeee0',
		categoryColor: '#c2660a',
	},
	{
		id: 'on-device-ai-ecosystem',
		title: '온디바이스 AI 확산과 관련 생태계 분석',
		category: '테크·AI',
		price: '₩23,000',
		thumbnailColor: '#33aca4',
		categoryBackground: '#efeaf9',
		categoryColor: '#6d3fd6',
	},
];

function AIRecommendCard({
	className = '',
	items = RECOMMEND_ITEMS,
	onItemClick,
	onViewAll,
	onManageRecommend,
}) {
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

			<ul className="ai-recommend-card__list">
				{items.map((item) => (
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

			<button type="button" className="ai-recommend-card__manage" onClick={onManageRecommend}>
				+ 추천 설정 관리
			</button>
		</section>
	);
}

export default AIRecommendCard;
