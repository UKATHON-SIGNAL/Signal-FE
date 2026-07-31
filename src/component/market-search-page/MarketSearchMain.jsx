import './MarketSearchMain.css';
import Aside from '../element/Aside';
import Header from '../element/Header';
import InfoCard from '../element/InfoCard';
import AIRecommendCard from './AIRecommendCard';
import UsageGuide from './UsageGuide';
import RecentlyTopic from './RecentlyTopic';

function MarketSearchMain() {
	return (
		<div className="market-search-screen">
			<Header />

			<div className="market-search-body">
				<Aside />

				<main className="market-search-content" aria-label="시장 탐색">
					<section className="market-search-heading">
						<h1 className="market-search-title">시장 탐색</h1>
						<p className="market-search-description">
							AI가 검토한 정보 카드를 둘러보고, 고정가로 전체 리서치를 열람하세요.
						</p>
					</section>

					<section className="market-search-layout" aria-label="시장 카드 레이아웃">
						<div className="market-search-main-column">
							<InfoCard
								size="medium"
								className="market-search-main-card"
								categoryLabel="산업·기업"
								title="HBM4 경쟁 구도와 수혜 기업 분석"
								description="HBM4 시장의 공급사 경쟁 구도와 핵심 수혜 기업의 포지션을 심층 분석했습니다."
								providerLabel="Insight Pro"
								statusLabel="검증완료"
								periodLabel="결과 기한 2026.07.19"
								sourceLabel="참고 소스 28개"
								estimatedLabel="AI 추정가 범위"
								estimatedValue="₩26,000~32,000"
								priceValue="₩29,000"
								actionLabel="전체 리서치 열람"
							/>
                            <InfoCard
								size="medium"
								className="market-search-main-card"
								categoryLabel="산업·기업"
								title="HBM4 경쟁 구도와 수혜 기업 분석"
								description="HBM4 시장의 공급사 경쟁 구도와 핵심 수혜 기업의 포지션을 심층 분석했습니다."
								providerLabel="Insight Pro"
								statusLabel="검증완료"
								periodLabel="결과 기한 2026.07.19"
								sourceLabel="참고 소스 28개"
								estimatedLabel="AI 추정가 범위"
								estimatedValue="₩26,000~32,000"
								priceValue="₩29,000"
								actionLabel="전체 리서치 열람"
							/>
                            <InfoCard
								size="medium"
								className="market-search-main-card"
								categoryLabel="산업·기업"
								title="HBM4 경쟁 구도와 수혜 기업 분석"
								description="HBM4 시장의 공급사 경쟁 구도와 핵심 수혜 기업의 포지션을 심층 분석했습니다."
								providerLabel="Insight Pro"
								statusLabel="검증완료"
								periodLabel="결과 기한 2026.07.19"
								sourceLabel="참고 소스 28개"
								estimatedLabel="AI 추정가 범위"
								estimatedValue="₩26,000~32,000"
								priceValue="₩29,000"
								actionLabel="전체 리서치 열람"
							/>
                            <InfoCard
								size="medium"
								className="market-search-main-card"
								categoryLabel="산업·기업"
								title="HBM4 경쟁 구도와 수혜 기업 분석"
								description="HBM4 시장의 공급사 경쟁 구도와 핵심 수혜 기업의 포지션을 심층 분석했습니다."
								providerLabel="Insight Pro"
								statusLabel="검증완료"
								periodLabel="결과 기한 2026.07.19"
								sourceLabel="참고 소스 28개"
								estimatedLabel="AI 추정가 범위"
								estimatedValue="₩26,000~32,000"
								priceValue="₩29,000"
								actionLabel="전체 리서치 열람"
							/>
						</div>

						<aside className="market-search-side-column" aria-label="시장 탐색 보조 정보">
							<AIRecommendCard />
							<UsageGuide />
							<RecentlyTopic />
						</aside>
					</section>
				</main>
			</div>
		</div>
	);
}
export default MarketSearchMain;