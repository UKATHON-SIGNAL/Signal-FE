import './MyMain.css';
import Aside from '../element/Aside';
import Header from '../element/Header';
import MyInfoCard from './MyInfoCard';
import MyAchive from './MyAchive';
import InfoCard from '../element/InfoCard';
import Settings from './Settings';
import InterestTopic from './InterestTopic';
import Help from './Help';

function MyMain() {
	const savedCards = [
		{
			categoryLabel: '산업·기업',
			title: 'HBM4 경쟁 구도와 수혜 기업 분석',
			providerLabel: 'Insight Pro',
			priceValue: '₩29,000',
		},
		{
			categoryLabel: '거시·경제',
			title: '원/달러 환율 전망과 수출 기업 영향 분석',
			providerLabel: 'FX Research',
			priceValue: '₩18,000',
		},
		{
			categoryLabel: '테크·AI',
			title: '조선업 슈퍼사이클, 지속 가능한가',
			providerLabel: 'Tech Horizon',
			priceValue: '₩23,000',
		},
	];

	const createdCards = [
		{
			categoryLabel: '거시·경제',
			title: '엔화 약세, 국내 수출주 영향 시나리오',
			providerLabel: '판매 34건',
			priceValue: '₩19,000',
		},
		{
			categoryLabel: '산업·기업',
			title: '실적시즌 프리뷰: 컨센서스 vs 서프라이즈',
			providerLabel: '판매 51건',
			priceValue: '₩17,900',
		},
		{
			categoryLabel: '테크·AI',
			title: '파운드리 3나노 수율 경쟁 점검',
			providerLabel: '판매 0건',
			priceValue: '₩26,000',
		},
	];

	return (
		<div className="my-main-screen">
			<Header />

			<div className="my-main-body">
				<Aside />

				<main className="my-main-content" aria-label="마이 페이지">
					<section className="my-main-intro" aria-label="마이 페이지 소개">
						<h1 className="my-main-title">마이페이지</h1>
						<p className="my-main-description">프로필, 저장·작성한 카드, 계정 설정을 한눈에 관리할 수 있습니다.</p>
					</section>

					<section className="my-main-top-grid" aria-label="프로필 및 성과">
						<MyInfoCard />
						<MyAchive />
					</section>

					<section className="my-main-section" aria-label="저장한 카드">
						<div className="my-main-section-head">
							<h2 className="my-main-section-title">저장한 카드</h2>
							<button type="button" className="my-main-link-button">
								전체 보기 &gt;
							</button>
						</div>
						<div className="my-main-card-grid">
							{savedCards.map((card) => (
								<InfoCard key={card.title} size="xs" {...card} />
							))}
						</div>
					</section>

					<section className="my-main-section" aria-label="작성한 카드">
						<div className="my-main-section-head">
							<h2 className="my-main-section-title">작성한 카드</h2>
							<button type="button" className="my-main-link-button">
								새로 작성하기 &gt;
							</button>
						</div>
						<div className="my-main-card-grid">
							{createdCards.map((card) => (
								<InfoCard key={card.title} size="xs" {...card} />
							))}
						</div>
					</section>

					<section className="my-main-bottom-grid" aria-label="설정 및 도움말">
						<div className="my-main-bottom-left">
							<Settings />
						</div>
						<div className="my-main-bottom-right">
							<InterestTopic />
							<Help />
						</div>
					</section>
				</main>
			</div>
		</div>
	);
}

export default MyMain;