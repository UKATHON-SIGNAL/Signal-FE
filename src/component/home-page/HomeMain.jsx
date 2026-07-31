import './HomeMain.css';
import { useNavigate } from 'react-router-dom';
import Aside from '../element/Aside';
import Header from '../element/Header';
import AIBriefSection from './AIBriefSection';
import StaticsCard from '../element/StaticsCard';
import InfoCard from '../element/InfoCard';
import QuickTask from './QuickTask';

const STATICS_ORDER = ['purchasedResearch', 'savedCard', 'postedCard', 'weeklyResult'];

const RECOMMENDED_CARDS = [
	{
		categoryLabel: '산업·기업',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		providerLabel: 'Insight Pro',
		purchaseCountLabel: '50명 구매',
		timeLabel: '2시간 전',
		priceValue: '₩29,000',
	},
	{
		categoryLabel: '거시·경제',
		title: '미국 금리 사이클 전환과 자산 배분 전략',
		providerLabel: 'Macro Lab',
		purchaseCountLabel: '130명 구매',
		timeLabel: '4시간 전',
		priceValue: '₩24,000',
	},
	{
		categoryLabel: '테크·AI',
		title: 'AI 에이전트 시장 규모 전망과 핵심 플레이어',
		providerLabel: 'Tech Horizon',
		purchaseCountLabel: '26명 구매',
		timeLabel: '6시간 전',
		priceValue: '₩22,000',
	},
	{
		categoryLabel: '소비자 트렌드',
		title: 'Z세대 소비 패턴 변화와 브랜드 기회 요인',
		providerLabel: 'Trend Lab',
		purchaseCountLabel: '14명 구매',
		timeLabel: '어제',
		priceValue: '₩16,000',
	},
	{
		categoryLabel: '산업·기업',
		title: '전기차 배터리 원가 구조와 수익성 민감도 분석',
		providerLabel: 'Battery Insight',
		purchaseCountLabel: '50명 구매',
		timeLabel: '어제',
		priceValue: '₩20,000',
	},
	{
		categoryLabel: '거시·경제',
		title: '원/달러 환율 전망과 수출 기업 영향 분석',
		providerLabel: 'FX Research',
		purchaseCountLabel: '70명 구매',
		timeLabel: '2일 전',
		priceValue: '₩18,000',
	},
];

const QUICK_TASK_ORDER = ['infoCardIssue', 'aiReportView', 'marketExplore'];

function HomeMain() {
	const navigate = useNavigate();

	const handleStaticsCardClick = (variant) => {
		if (variant === 'purchasedResearch') {
			navigate('/my-purchase-page');
			return;
		}

		navigate('/my-page');
	};

	return (
		<div className="home-main-screen">
			<Header />

			<div className="home-main-body">
				<Aside />

				<main className="home-main-content">
					<section className="home-main-section home-main-section--brief" aria-label="AI 브리핑">
						<AIBriefSection />
					</section>

					<section className="home-main-section home-main-section--statics" aria-label="통계 카드">
						<div className="home-main-statics-grid">
							{STATICS_ORDER.map((variant) => (
								<StaticsCard key={variant} variant={variant} onClick={() => handleStaticsCardClick(variant)} />
							))}
						</div>
					</section>

					<section className="home-main-section home-main-section--recommended" aria-label="추천 정보 카드">
						<div className="home-main-section-head">
							<h2 className="home-main-section-title">추천 정보 카드</h2>
							<p className="home-main-section-description">회원님의 관심사를 기반으로 추천했어요.</p>
							<button type="button" className="home-main-section-link">
								전체 보기 →
							</button>
						</div>

						<div className="home-main-info-grid">
							{RECOMMENDED_CARDS.map((card) => (
								<InfoCard key={`${card.title}-${card.priceValue}`} size="compact" {...card} />
							))}
						</div>
					</section>

					<section className="home-main-notice" aria-label="서비스 고지">
						<p>
							Signal Market은 투자자문이 아닌 정보 제공 플랫폼입니다. 투자 판단과 책임은 본인에게 있으며, 특정 성과를 보장하지 않습니다.
						</p>
					</section>

					<section className="home-main-section home-main-section--quick-task" aria-label="빠른 작업">
						<h2 className="home-main-section-title">빠른 작업</h2>
						<div className="home-main-quick-grid">
							{QUICK_TASK_ORDER.map((variant) => (
								<QuickTask key={variant} variant={variant} />
							))}
						</div>
					</section>
				</main>
			</div>
		</div>
	);
}
export default HomeMain;