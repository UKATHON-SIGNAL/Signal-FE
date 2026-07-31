import './MarketSearchMain.css';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Aside from '../element/Aside';
import Header from '../element/Header';
import InfoCard from '../element/InfoCard';
import AIRecommendCard from './AIRecommendCard';
import UsageGuide from './UsageGuide';
import RecentlyTopic from './RecentlyTopic';
import { getCards, CARD_SORT, CARD_STATUS } from '../../api/cardsApi';
import { getApiErrorMessage } from '../../api/httpClient';

function MarketSearchMain() {
	const location = useLocation();
	const searchParams = new URLSearchParams(location.search);
	const userId = searchParams.get('userId') || searchParams.get('viewerId');
	const [cards, setCards] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState('');

	useEffect(() => {
		const controller = new AbortController();

		async function fetchCards() {
			setIsLoading(true);
			setErrorMessage('');

			try {
				const response = await getCards(
					{
						status: CARD_STATUS.PUBLISHED,
						sort: CARD_SORT.LATEST,
					},
					{ signal: controller.signal }
				);

				setCards(Array.isArray(response) ? response : []);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsLoading(false);
			}
		}

		fetchCards();

		return () => {
			controller.abort();
		};
	}, []);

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
							{isLoading ? <p>카드 목록을 불러오는 중입니다...</p> : null}
							{!isLoading && errorMessage ? <p>{errorMessage}</p> : null}
							{!isLoading && !errorMessage && !cards.length ? <p>표시할 카드가 없습니다.</p> : null}
							{cards.map((card) => (
								<InfoCard
									key={card.id}
									size="medium"
									className="market-search-main-card"
									card={card}
								/>
							))}
						</div>

						<aside className="market-search-side-column" aria-label="시장 탐색 보조 정보">
							<AIRecommendCard userId={userId} />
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