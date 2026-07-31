import './MyPurchaseMain.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Aside from '../element/Aside';
import Header from '../element/Header';
import StaticsCard from '../element/StaticsCard';
import InfoCard from '../element/InfoCard';
import SafeBusinessModel from './SafeBusinessModel';
import MyCollectionGuide from './MyCollectionGuide';
import RecentlyUpdate from './RecentlyUpdate';
import { confirmPurchaseResult, getMyPurchaseSummary } from '../../api/purchasesApi';
import { getApiErrorMessage } from '../../api/httpClient';

const TAB_ITEMS = ['전체', '진행 중', '결과 확인', '저장함'];
const MY_PURCHASE_USER_ID = 1;

const INITIAL_SUMMARY = {
	purchasedCount: 14,
	totalPurchaseAmount: 312000,
	pendingConfirmationCount: 3,
	savedCount: 27,
	interestTopicCount: 8,
};

const INITIAL_PURCHASE_ITEMS = [
	{
		id: 1,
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
		id: 2,
		className: 'is-pending',
		categoryLabel: '거시·경제',
		title: '미국 금리 사이클 전환과 자산 배분 전략',
		providerLabel: 'AI 검토 상태',
		statusLabel: '결과 확인 대기',
		timeLabel: '구매일 2026.07.17',
		priceValue: '₩24,000',
		actionLabel: '결과 확인',
	},
	{
		id: 3,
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
		id: 4,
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
		id: 5,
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

function formatDateToDots(value) {
	const date = value instanceof Date ? value : new Date(value);

	if (Number.isNaN(date.getTime())) {
		return '';
	}

	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}.${month}.${day}`;
}

function formatCurrency(value) {
	const amount = Number(value);

	if (!Number.isFinite(amount)) {
		return '₩0';
	}

	return `₩${amount.toLocaleString('ko-KR')}`;
}

function MyPurchaseMain() {
	const navigate = useNavigate();
	const [purchaseItems, setPurchaseItems] = useState(INITIAL_PURCHASE_ITEMS);
	const [summary, setSummary] = useState(INITIAL_SUMMARY);
	const [summaryErrorMessage, setSummaryErrorMessage] = useState('');
	const [isConfirmingPurchaseId, setIsConfirmingPurchaseId] = useState(null);
	const [actionMessage, setActionMessage] = useState('');

	useEffect(() => {
		const controller = new AbortController();

		async function fetchMyPurchaseSummary() {
			setSummaryErrorMessage('');

			try {
				const response = await getMyPurchaseSummary(MY_PURCHASE_USER_ID, {
					signal: controller.signal,
				});

				setSummary({
					purchasedCount: Number(response?.purchasedCount) || 0,
					totalPurchaseAmount: Number(response?.totalPurchaseAmount) || 0,
					pendingConfirmationCount: Number(response?.pendingConfirmationCount) || 0,
					savedCount: Number(response?.savedCount) || 0,
					interestTopicCount: Number(response?.interestTopicCount) || 0,
				});
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setSummaryErrorMessage(getApiErrorMessage(error));
			}
		}

		fetchMyPurchaseSummary();

		return () => {
			controller.abort();
		};
	}, []);

	const handleStaticsCardClick = (variant) => {
		if (variant === 'purchasedResearch') {
			navigate('/my-purchase-page');
			return;
		}

		navigate('/my-page');
	};

	const handlePurchaseActionClick = async (item) => {
		if (item.className !== 'is-pending' || isConfirmingPurchaseId !== null) {
			return;
		}

		const purchaseId = Number(item.id);
		if (!Number.isInteger(purchaseId) || purchaseId <= 0) {
			setActionMessage('결과 확인 요청에 필요한 구매 ID가 유효하지 않습니다.');
			return;
		}

		setIsConfirmingPurchaseId(purchaseId);
		setActionMessage('결과 확인 처리 중입니다...');

		try {
			await confirmPurchaseResult(purchaseId);

			setPurchaseItems((prevItems) =>
				prevItems.map((prevItem) => {
					if (prevItem.id !== purchaseId) {
						return prevItem;
					}

					return {
						...prevItem,
						className: 'is-complete',
						statusLabel: '확인 완료',
						timeLabel: `결과 확인 ${formatDateToDots(new Date())}`,
						actionLabel: '리서치 다시 보기',
					};
				})
			);

			setActionMessage('결과 확인이 완료되었습니다.');
		} catch (error) {
			setActionMessage(`결과 확인 처리 실패: ${getApiErrorMessage(error)}`);
		} finally {
			setIsConfirmingPurchaseId(null);
		}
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
							count={summary.purchasedCount}
							description={`총 구매 금액 ${formatCurrency(summary.totalPurchaseAmount)}`}
							onClick={() => handleStaticsCardClick('purchasedResearch')}
						/>
						<StaticsCard
							variant="weeklyResult"
							title="결과 확인 대기"
							count={summary.pendingConfirmationCount}
							description="최근 구매 3일 이내"
							iconBackground="#c2660a"
							onClick={() => handleStaticsCardClick('weeklyResult')}
						/>
						<StaticsCard
							variant="postedCard"
							title="저장한 카드"
							count={summary.savedCount}
							description={`관심 주제 ${summary.interestTopicCount}개`}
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

					{summaryErrorMessage ? <p>{`구매 통계 조회 실패: ${summaryErrorMessage}`}</p> : null}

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

					{actionMessage ? (
						<p className="my-purchase-action-message" aria-live="polite">
							{actionMessage}
						</p>
					) : null}

					<div className="my-purchase-layout">
						<section className="my-purchase-primary" aria-label="구매 리서치 목록">
							<div className="my-purchase-list">
								{purchaseItems.map((item) => {
									const isPendingItem = item.className === 'is-pending';
									const isConfirming = isConfirmingPurchaseId === item.id;

									return (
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
										actionLabel={isConfirming ? '확인 중...' : item.actionLabel}
										className={`my-purchase-list-card ${item.className}`}
										onActionClick={() => handlePurchaseActionClick(item)}
										actionDisabled={isPendingItem && isConfirmingPurchaseId !== null}
									/>
									);
								})}
							</div>

							<footer className="my-purchase-footer" aria-label="목록 페이지">
								<p className="my-purchase-total">총 {purchaseItems.length}건</p>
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
