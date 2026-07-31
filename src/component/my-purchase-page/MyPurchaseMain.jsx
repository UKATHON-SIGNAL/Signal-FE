import './MyPurchaseMain.css';
import { useNavigate } from 'react-router-dom';
import Aside from '../element/Aside';
import Header from '../element/Header';
import StaticsCard from '../element/StaticsCard';
import InfoCard from '../element/InfoCard';
import SafeBusinessModel from './SafeBusinessModel';
import MyCollectionGuide from './MyCollectionGuide';
import RecentlyUpdate from './RecentlyUpdate';

const TAB_ITEMS = ['전체', '진행 중', '결과 확인', '저장함'];

const PURCHASE_ITEMS = [
	{
		id: 'hbm4-competition',
		className: 'is-complete',
		categoryLabel: '산업·기업',
		title: 'HBM4 경쟁 구도와 수혜 기업 분석',
		providerLabel: 'AI 검토 상태',
		statusLabel: '검증 완료',
		timeLabel: '구매일 2026.07.19',
		priceValue: '₩29,000',
		actionLabel: '리서치 다시 보기',
	},
	{
		id: 'us-rate-cycle',
		className: 'is-pending',
		categoryLabel: '거시·경제',
		title: '미국 금리 사이클 전환과 자산 배분 전략',
		providerLabel: 'AI 검토 상태',
		statusLabel: '진행 중',
		timeLabel: '구매일 2026.07.17',
		priceValue: '₩24,000',
		actionLabel: '결과 확인',
	},
	{
		id: 'ai-agent-market',
		className: 'is-complete',
		categoryLabel: '테크·AI',
		title: 'AI 에이전트 시장 규모 전망과 핵심 플레이어',
		providerLabel: 'AI 검토 상태',
		statusLabel: '검증 완료',
		timeLabel: '구매일 2026.07.16',
		priceValue: '₩22,000',
		actionLabel: '리서치 다시 보기',
	},
	{
		id: 'z-trend',
		className: 'is-saved',
		categoryLabel: '소비자 트렌드',
		title: 'Z세대 소비 패턴 변화와 브랜드 기회 요인',
		providerLabel: 'AI 검토 상태',
		statusLabel: '저장함',
		timeLabel: '구매일 2026.07.14',
		priceValue: '₩16,000',
		actionLabel: '리서치 보기',
	},
	{
		id: 'usdkrw-impact',
		className: 'is-complete',
		categoryLabel: '거시·경제',
		title: '원/달러 환율 전망과 수출 기업 영향 분석',
		providerLabel: 'AI 검토 상태',
		statusLabel: '검증 완료',
		timeLabel: '구매일 2026.07.12',
		priceValue: '₩18,000',
		actionLabel: '리서치 다시 보기',
	},
];

function MyPurchaseMain() {
	const navigate = useNavigate();

	const handleStaticsCardClick = (variant) => {
		if (variant === 'purchasedResearch') {
			navigate('/my-purchase-page');
			return;
		}

		navigate('/my-page');
	};

	return (
		<div className="my-purchase-screen">
			<Header />

			<div className="my-purchase-body">
				<Aside />

				<main className="my-purchase-content" aria-label="내 구매 리서치">
					<header className="my-purchase-heading">
						<h1 className="my-purchase-title">내 구매</h1>
						<p className="my-purchase-description">
							구매한 리서치, 저장한 카드, 결과 업데이트를 한눈에 확인하세요.
						</p>
					</header>

					<section className="my-purchase-statics" aria-label="구매 통계">
						<StaticsCard
							variant="purchasedResearch"
							count={14}
							description="총 구매 금액 ₩312,000"
							onClick={() => handleStaticsCardClick('purchasedResearch')}
						/>
						<StaticsCard
							variant="weeklyResult"
							title="결과 확인 대기"
							count={3}
							description="최근 구매 3일 이내"
							iconBackground="#c2660a"
							onClick={() => handleStaticsCardClick('weeklyResult')}
						/>
						<StaticsCard
							variant="postedCard"
							title="저장한 카드"
							count={27}
							description="관심 주제 8개"
							onClick={() => handleStaticsCardClick('postedCard')}
						/>
						<StaticsCard
							variant="savedCard"
							title="다운로드 가능 리포트"
							count={5}
							description="PDF 파일 준비 완료"
							iconBackground="#16a34a"
							onClick={() => handleStaticsCardClick('savedCard')}
						/>
					</section>

					<section className="my-purchase-toolbar" aria-label="리서치 필터">
						<div className="my-purchase-tabs" role="tablist" aria-label="리서치 상태">
							{TAB_ITEMS.map((tab, index) => (
								<button
									key={tab}
									type="button"
									role="tab"
									aria-selected={index === 0}
									className={`my-purchase-tab ${index === 0 ? 'is-active' : ''}`.trim()}
								>
									{tab}
								</button>
							))}
						</div>

						<button type="button" className="my-purchase-sort">
							정렬: 최신순
						</button>
					</section>

					<div className="my-purchase-layout">
						<section className="my-purchase-primary" aria-label="구매 리서치 목록">
							<div className="my-purchase-list">
								{PURCHASE_ITEMS.map((item) => (
									<InfoCard
										key={item.id}
										size="compact"
										showBookmark={false}
										showPurchaseCount={false}
										categoryLabel={item.categoryLabel}
										title={item.title}
										providerLabel={item.providerLabel}
										statusLabel={item.statusLabel}
										timeLabel={item.timeLabel}
										priceValue={item.priceValue}
										actionLabel={item.actionLabel}
										className={`my-purchase-list-card ${item.className}`}
									/>
								))}
							</div>

							<footer className="my-purchase-footer" aria-label="목록 페이지">
								<p className="my-purchase-total">총 14건</p>
								<nav className="my-purchase-pagination" aria-label="페이지 탐색">
									<button type="button" aria-label="이전 페이지" className="page-nav">
										&lt;
									</button>
									<button type="button" className="page-number is-active" aria-current="page">
										1
									</button>
									<button type="button" className="page-number">
										2
									</button>
									<button type="button" aria-label="다음 페이지" className="page-nav">
										&gt;
									</button>
								</nav>
							</footer>
						</section>

						<aside className="my-purchase-secondary" aria-label="보조 정보">
							<SafeBusinessModel />
							<RecentlyUpdate />
							<MyCollectionGuide />
						</aside>
					</div>
				</main>
			</div>
		</div>
	);
}

export default MyPurchaseMain;
