import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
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
import { getCardById } from '../../api/cardsApi';
import { createPurchase } from '../../api/purchasesApi';
import { getApiErrorMessage } from '../../api/httpClient';

const AI_VERIFICATION_STATUS_LABELS = {
	PENDING: '검증 대기',
	IN_PROGRESS: '검증 중',
	PASSED: '검증완료',
	FAILED: '검증실패',
};

function formatDateToDots(value) {
	if (!value) {
		return '-';
	}

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return '-';
	}

	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}.${month}.${day}`;
}

function formatCurrency(value) {
	if (typeof value !== 'number' || Number.isNaN(value)) {
		return '-';
	}

	return `₩${new Intl.NumberFormat('ko-KR').format(value)}`;
}

function formatRange(minValue, maxValue) {
	const min = formatCurrency(minValue);
	const max = formatCurrency(maxValue);

	if (min === '-' || max === '-') {
		return '-';
	}

	return `${min} ~ ${max}`;
}

function getAccessState(card) {
	return Boolean(card?.hasFullAccess);
}

function normalizeSources(sources) {
	if (!Array.isArray(sources)) {
		return [];
	}

	return sources
		.map((source, index) => {
			if (typeof source === 'string') {
				return {
					id: `${index}-${source}`,
					label: source,
					href: source,
				};
			}

			if (!source || typeof source !== 'object') {
				return null;
			}

			return {
				id: source.id ?? `${index}-${source.url ?? source.link ?? source.label ?? 'source'}`,
				label: source.label ?? source.url ?? source.link ?? `출처 ${index + 1}`,
				href: source.href ?? source.url ?? source.link ?? '#',
			};
		})
		.filter(Boolean);
}

function ResearchDetailPage() {
	const { cardId: cardIdParam } = useParams();
	const location = useLocation();
	const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
	const viewerId = searchParams.get('viewerId');
	const resolvedCardId = cardIdParam ?? searchParams.get('cardId');

	const [card, setCard] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState('');
	const [isPurchased, setIsPurchased] = useState(false);
	const [purchaseRecord, setPurchaseRecord] = useState(null);
	const [purchaseErrorMessage, setPurchaseErrorMessage] = useState('');
	const [isPurchasing, setIsPurchasing] = useState(false);

	useEffect(() => {
		const controller = new AbortController();

		async function fetchCard() {
			if (!resolvedCardId) {
				setCard(null);
				setIsPurchased(false);
				setPurchaseRecord(null);
				setPurchaseErrorMessage('');
				setIsLoading(false);
				setErrorMessage('카드 ID가 없습니다. 상세 페이지는 /research-detail-page/{cardId} 형식으로 열어 주세요.');
				return;
			}

			setIsLoading(true);
			setErrorMessage('');
			setPurchaseErrorMessage('');

			try {
				const response = await getCardById(
					resolvedCardId,
					viewerId ? { viewerId } : {},
					{ signal: controller.signal }
				);

				setCard(response);
				setIsPurchased(getAccessState(response));
				setPurchaseRecord(response?.hasFullAccess ? { purchasePrice: response.salePrice, purchasedAt: response.purchasedAt } : null);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setCard(null);
				setIsPurchased(false);
				setPurchaseRecord(null);
				setErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsLoading(false);
			}
		}

		fetchCard();

		return () => {
			controller.abort();
		};
	}, [resolvedCardId, viewerId]);

	const hasFullAccess = isPurchased || getAccessState(card);
	const category = card?.categoryName ?? '카드 상세';
	const title = card?.title ?? '카드 정보를 불러오는 중입니다';
	const provider = card?.authorNickname ?? '작성자 정보 없음';
	const status = AI_VERIFICATION_STATUS_LABELS[card?.aiVerificationStatus] ?? card?.aiVerificationStatus ?? '검증 상태 없음';
	const publishedDate = formatDateToDots(card?.publishedAt);
	const resultDueDate = formatDateToDots(card?.resultDueAt);
	const summaryText = hasFullAccess ? card?.evidenceSummary ?? card?.summary ?? '' : card?.summary ?? '';
	const claimText = card?.claim ?? '';
	const successText = hasFullAccess ? card?.successCondition ?? '구매 후 조건이 표시됩니다.' : '구매 후 조건이 표시됩니다.';
	const failureText = hasFullAccess ? card?.failureCondition ?? '구매 후 조건이 표시됩니다.' : '구매 후 조건이 표시됩니다.';
	const sourceLinks = hasFullAccess ? normalizeSources(card?.sources) : [];
	const initial = (provider || 'M').trim().charAt(0).toUpperCase() || 'M';
	const purchasePrice = purchaseRecord?.purchasePrice ?? card?.salePrice;
	const purchaseDate = purchaseRecord?.purchasedAt ?? card?.purchasedAt ?? card?.publishedAt;
	const purchaseMeta = `${formatCurrency(purchasePrice)} · ${formatDateToDots(purchaseDate)} 구매`;
	const purchaseButtonText = isPurchasing ? '구매 처리 중...' : '전체 리서치 구매하기';
	const previewMetaItems = [
		{ id: 'deadline', label: '결과 기한', value: resultDueDate },
		{ id: 'source', label: '참고 소스', value: typeof card?.sourceCount === 'number' ? `${card.sourceCount}개` : '-' },
		{ id: 'price-range', label: 'AI 추천가 범위', value: formatRange(card?.recommendedPriceMin, card?.recommendedPriceMax) },
	];
	const purchasedMetaItems = [
		{ id: 'deadline', label: '결과 기한', value: resultDueDate },
		{ id: 'source', label: '참고 소스', value: typeof card?.sourceCount === 'number' ? `${card.sourceCount}개` : '-' },
		{ id: 'fixed-price', label: '고정 판매가', value: formatCurrency(card?.salePrice) },
		{ id: 'result-status', label: '결과 상태', value: card?.resultStatus ?? '진행 중' },
	];
	const metaItems = hasFullAccess ? purchasedMetaItems : previewMetaItems;
	const buyerId = Number(viewerId);
	const cardId = Number(resolvedCardId);

	const handlePurchase = async () => {
		if (isPurchasing) {
			return;
		}

		if (!viewerId || !Number.isFinite(buyerId)) {
			setPurchaseErrorMessage('구매자 정보가 없습니다. viewerId가 포함된 주소로 다시 열어 주세요.');
			return;
		}

		if (!Number.isFinite(cardId)) {
			setPurchaseErrorMessage('카드 정보를 확인할 수 없습니다.');
			return;
		}

		setIsPurchasing(true);
		setPurchaseErrorMessage('');

		try {
			const response = await createPurchase({ buyerId, cardId });
			setPurchaseRecord(response);
			setIsPurchased(true);
			setPurchaseErrorMessage('');
		} catch (error) {
			setPurchaseErrorMessage(getApiErrorMessage(error));
		} finally {
			setIsPurchasing(false);
		}
	};

	if (isLoading) {
		return (
			<div className="research-detail-screen">
				<Header />
				<div className="research-detail-body">
					<Aside />
					<div className="research-detail-main">
						<main className="research-detail-layout" aria-label="리서치 상세">
							<p>카드 정보를 불러오는 중입니다...</p>
						</main>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="research-detail-screen">
			<Header />

			<div className="research-detail-body">
				<Aside />

				<div className="research-detail-main">
					<div className="research-detail-layout">
						<main className="research-detail-content" aria-label="리서치 상세">
							<Link className="research-detail-backlink" to="/market-search-page">
								<span className="research-detail-backlink__icon" aria-hidden="true" />
								<span>{hasFullAccess ? '내 구매로 돌아가기' : '시장 탐색으로 돌아가기'}</span>
							</Link>

							{errorMessage ? <p>{errorMessage}</p> : null}
							{purchaseErrorMessage ? <p>{purchaseErrorMessage}</p> : null}

							{!errorMessage ? (
								<>
									<TitleCard
										category={category}
										title={title}
										provider={provider}
										status={status}
										completionBadge={hasFullAccess ? '구매 완료' : ''}
										publishedDate={publishedDate}
										metaItems={metaItems}
									/>

									<CoreClaim claim={claimText} />

									{hasFullAccess ? (
										<>
											<BasisSummary summary={summaryText} />
											<ConditionCard
												successText={successText}
												failureText={failureText}
												sourceLinks={sourceLinks}
											/>
										</>
									) : (
										<section className="research-detail-preview" aria-label="근거 요약 미리보기">
											<BasisSummary summary={summaryText} className="research-detail-preview__basis" />
											<div className="research-detail-preview__overlay">
												<div className="research-detail-preview__badge" aria-hidden="true" />
												<p className="research-detail-preview__message">구매 후 전체 내용을 확인할 수 있습니다</p>
												<button
													type="button"
													className="research-detail-preview__button"
													onClick={handlePurchase}
													disabled={isPurchasing}
												>
													{isPurchasing ? '구매 처리 중...' : `${formatCurrency(card?.salePrice)}에 전체 리서치 구매하기`}
												</button>
											</div>
										</section>
									)}
								</>
							) : null}
						</main>

						<aside className="research-detail-rail" aria-label="구매 및 작성자 정보">
							{hasFullAccess ? (
								<PurchaseCompleteCard
									purchaseMeta={purchaseMeta}
									onDownload={() => {}}
									onSave={() => {}}
								/>
							) : (
								<PriceCard
									purchaseButtonText={purchaseButtonText}
									isPurchasing={isPurchasing}
									priceValue={formatCurrency(card?.salePrice)}
									onPurchase={handlePurchase}
									onSave={() => {}}
								/>
							)}

							<EditorInfo
								provider={provider}
								role={card?.authorVerified ? '검증된 작성자' : '작성자'}
								initial={initial}
								stats={[
									{ id: 'hit-rate', value: card?.authorVerified ? '인증됨' : '미인증', label: '검증 상태' },
									{ id: 'published-cards', value: typeof card?.purchaseCount === 'number' ? `${card.purchaseCount}건` : '0건', label: '구매 수' },
								]}
							/>
						</aside>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ResearchDetailPage;
