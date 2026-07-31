import './HomeMain.css';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Aside from '../element/Aside';
import Header from '../element/Header';
import AIBriefSection from './AIBriefSection';
import StaticsCard from '../element/StaticsCard';
import InfoCard from '../element/InfoCard';
import QuickTask from './QuickTask';
import { getHomeSummary } from '../../api/homeApi';
import { CARD_SORT, CARD_STATUS, getCards, getRecommendedCards } from '../../api/cardsApi';
import { getApiErrorMessage } from '../../api/httpClient';

const STATICS_ORDER = ['purchasedResearch', 'savedCard', 'postedCard', 'weeklyResult'];

const QUICK_TASK_ORDER = ['infoCardIssue', 'aiReportView', 'marketExplore'];
const RECOMMENDED_LIMIT = 6;
const INITIAL_HOME_SUMMARY = {
	purchasedCount: 0,
	lastPurchasedAt: '',
	savedCount: 0,
	interestTopicCount: 0,
	publishedCount: 0,
	inReviewCount: 0,
	resultsConfirmedThisWeek: 0,
};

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

function HomeMain() {
	const location = useLocation();
	const navigate = useNavigate();
	const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
	const userId = searchParams.get('userId') || searchParams.get('viewerId');
	const [homeSummary, setHomeSummary] = useState(INITIAL_HOME_SUMMARY);
	const [homeSummaryError, setHomeSummaryError] = useState('');
	const [recommendedCards, setRecommendedCards] = useState([]);
	const [isLoadingRecommendedCards, setIsLoadingRecommendedCards] = useState(true);
	const [recommendedCardsError, setRecommendedCardsError] = useState('');

	useEffect(() => {
		if (!userId) {
			setHomeSummary(INITIAL_HOME_SUMMARY);
			setHomeSummaryError('');
			return undefined;
		}

		const controller = new AbortController();

		async function fetchHomeSummary() {
			setHomeSummaryError('');

			try {
				const response = await getHomeSummary(userId, {
					signal: controller.signal,
				});

				setHomeSummary({
					purchasedCount: Number(response?.purchasedCount) || 0,
					lastPurchasedAt: response?.lastPurchasedAt || '',
					savedCount: Number(response?.savedCount) || 0,
					interestTopicCount: Number(response?.interestTopicCount) || 0,
					publishedCount: Number(response?.publishedCount) || 0,
					inReviewCount: Number(response?.inReviewCount) || 0,
					resultsConfirmedThisWeek: Number(response?.resultsConfirmedThisWeek) || 0,
				});
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setHomeSummary(INITIAL_HOME_SUMMARY);
				setHomeSummaryError(getApiErrorMessage(error));
			}
		}

		fetchHomeSummary();

		return () => {
			controller.abort();
		};
	}, [userId]);

	const staticsCards = useMemo(
		() => ({
			purchasedResearch: {
				count: homeSummary.purchasedCount,
				description: homeSummary.lastPurchasedAt
					? `최근 구매 ${formatDateToDots(homeSummary.lastPurchasedAt)}`
					: '최근 구매 내역 없음',
			},
			savedCard: {
				count: homeSummary.savedCount,
				description: `관심 주제 ${homeSummary.interestTopicCount}개`,
			},
			postedCard: {
				count: homeSummary.publishedCount,
				description: `검토 진행 중 ${homeSummary.inReviewCount}건`,
			},
			weeklyResult: {
				count: homeSummary.resultsConfirmedThisWeek,
				description: '이번 주 결과 확인 건수',
			},
		}),
		[homeSummary]
	);

	useEffect(() => {
		const controller = new AbortController();

		async function fetchRecommendedCards() {
			setIsLoadingRecommendedCards(true);
			setRecommendedCardsError('');

			try {
				const response = await getRecommendedCards(userId || undefined, RECOMMENDED_LIMIT, {
					signal: controller.signal,
				});

				setRecommendedCards(Array.isArray(response) ? response : []);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				if (!userId) {
					try {
						const fallbackResponse = await getCards(
							{
								status: CARD_STATUS.PUBLISHED,
								sort: CARD_SORT.LATEST,
								limit: RECOMMENDED_LIMIT,
							},
							{ signal: controller.signal }
						);

						setRecommendedCards(Array.isArray(fallbackResponse) ? fallbackResponse : []);
						setRecommendedCardsError('');
						return;
					} catch (fallbackError) {
						if (controller.signal.aborted) {
							return;
						}

						setRecommendedCards([]);
						setRecommendedCardsError(getApiErrorMessage(fallbackError));
						return;
					}
				}

				setRecommendedCards([]);
				setRecommendedCardsError(getApiErrorMessage(error));
			} finally {
				setIsLoadingRecommendedCards(false);
			}
		}

		fetchRecommendedCards();

		return () => {
			controller.abort();
		};
	}, [userId]);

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
								<StaticsCard
									key={variant}
									variant={variant}
									count={staticsCards[variant]?.count}
									description={staticsCards[variant]?.description}
									onClick={() => handleStaticsCardClick(variant)}
								/>
							))}
						</div>
						{homeSummaryError ? <p>{`홈 통계 조회 실패: ${homeSummaryError}`}</p> : null}
					</section>

					<section className="home-main-section home-main-section--recommended" aria-label="추천 정보 카드">
						<div className="home-main-section-head">
							<h2 className="home-main-section-title">추천 정보 카드</h2>
							<p className="home-main-section-description">회원님의 관심사를 기반으로 추천했어요.</p>
							<button type="button" className="home-main-section-link">
								전체 보기 →
							</button>
						</div>

						{isLoadingRecommendedCards ? <p>추천 카드를 불러오는 중입니다...</p> : null}
						{!isLoadingRecommendedCards && recommendedCardsError ? <p>{recommendedCardsError}</p> : null}
						{!isLoadingRecommendedCards && !recommendedCardsError && !recommendedCards.length ? (
							<p>표시할 추천 카드가 없습니다.</p>
						) : null}

						<div className="home-main-info-grid">
							{recommendedCards.map((card) => (
								<InfoCard key={card.id} size="compact" card={card} />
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