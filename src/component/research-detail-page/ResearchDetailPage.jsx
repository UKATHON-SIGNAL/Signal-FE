import { useState } from 'react';
import './ResearchDetailPage.css';
import Header from '../element/Header';
import Aside from '../element/Aside';
import TitleCard from './TitleCard';
import ConditionCard from './ConditionCard';
import CoreClaim from './CoreClaim';
import BasisSummary from './BasisSummary';
import PriceCard from './PriceCard';
import PurchaseCompleteCard from './PurchaseCompleteCard';
import EditorInfo from './EditorInfo';

const PREVIEW_SUMMARY =
	'연준의 최근 점도표 변화와 위원별 발언을 종합하면 향후 두 차례 회의에서 점진적 인하 가능성이 높아지고 있습니다. 과거 유사한 금리 전환 국면에서 장기 국채와 성장주는 평균적으로 시장 대비 초과 수익을 기록했으며, 특히 정책 전환 초기 3~6개월 구간에서 이러한 경향이 뚜렷하게 나타났습니다. 이번 사이클에서도 유사한 패턴이 재현될 가능성을 다각도로 검토했습니다.';

const TITLE_CARD_COMMON = {
	category: '거시·경제',
	title: '미국 금리 사이클 전환과 자산 배분 전략',
	provider: 'Macro Lab',
	status: '검증완료',
	publishedDate: '2026.07.21',
};

const TITLE_CARD_PREVIEW_META = [
	{ id: 'deadline', label: '결과 기한', value: '2026.09.18' },
	{ id: 'source', label: '참고 소스', value: '34개' },
	{ id: 'price-range', label: 'AI 추천가 범위', value: '₩22,000 ~ ₩28,000' },
];

const TITLE_CARD_PURCHASED_META = [
	{ id: 'deadline', label: '결과 기한', value: '2026.09.18' },
	{ id: 'source', label: '참고 소스', value: '34개' },
	{ id: 'fixed-price', label: '고정 판매가', value: '₩24,000' },
	{ id: 'result-status', label: '결과 상태', value: '진행 중' },
];

function ResearchDetailPage() {
	const [isPurchased, setIsPurchased] = useState(false);

	const handlePurchase = () => {
		setIsPurchased(true);
	};

	return (
		<div className="research-detail-screen">
			<Header />

			<div className="research-detail-body">
				<Aside />

				<div className="research-detail-main">
					<div className="research-detail-layout">
						<main className="research-detail-content" aria-label="리서치 상세">
							<a className="research-detail-backlink" href="/market-search-page">
								<span className="research-detail-backlink__icon" aria-hidden="true" />
								<span>{isPurchased ? '내 구매로 돌아가기' : '시장 탐색으로 돌아가기'}</span>
							</a>

							<TitleCard
								{...TITLE_CARD_COMMON}
								completionBadge={isPurchased ? '구매 완료' : ''}
								publishedDate={isPurchased ? '2026.07.17' : TITLE_CARD_COMMON.publishedDate}
								metaItems={isPurchased ? TITLE_CARD_PURCHASED_META : TITLE_CARD_PREVIEW_META}
							/>

							<CoreClaim />

							{isPurchased ? (
								<>
									<BasisSummary />
									<ConditionCard />
								</>
							) : (
								<section className="research-detail-preview" aria-label="근거 요약 미리보기">
									<BasisSummary summary={PREVIEW_SUMMARY} className="research-detail-preview__basis" />
									<div className="research-detail-preview__overlay">
										<div className="research-detail-preview__badge" aria-hidden="true" />
										<p className="research-detail-preview__message">구매 후 전체 내용을 확인할 수 있습니다</p>
										<button
											type="button"
											className="research-detail-preview__button"
											onClick={handlePurchase}
										>
											₩24,000에 전체 리서치 구매하기
										</button>
									</div>
								</section>
							)}
						</main>

						<aside className="research-detail-rail" aria-label="구매 및 작성자 정보">
							{isPurchased ? (
								<PurchaseCompleteCard
									purchaseMeta="₩24,000 · 2026.07.17 구매"
									onDownload={handlePurchase}
									onSave={handlePurchase}
								/>
							) : (
								<PriceCard
									purchaseButtonText="전체 리서치 구매하기"
									onPurchase={handlePurchase}
									onSave={handlePurchase}
								/>
							)}

							<EditorInfo />
						</aside>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ResearchDetailPage;
