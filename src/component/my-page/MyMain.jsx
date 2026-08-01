import './MyMain.css';
import { useEffect, useState } from 'react';
import Aside from '../element/Aside';
import Header from '../element/Header';
import MyInfoCard from './MyInfoCard';
import MyAchive from './MyAchive';
import InfoCard from '../element/InfoCard';
import Settings from './Settings';
import InterestTopic from './InterestTopic';
import Help from './Help';
import { getCards, CARD_SORT } from '../../api/cardsApi';
import { getApiErrorMessage } from '../../api/httpClient';
import { getSavedCards, subscribeSavedCards } from '../../api/savedCardsStorage';

const MY_AUTHOR_ID = 1;

function MyMain() {
	const [savedCards, setSavedCards] = useState([]);
	const [createdCards, setCreatedCards] = useState([]);
	const [isCreatedCardsLoading, setIsCreatedCardsLoading] = useState(true);
	const [createdCardsErrorMessage, setCreatedCardsErrorMessage] = useState('');

	useEffect(() => {
		setSavedCards(getSavedCards());

		return subscribeSavedCards((nextSavedCards) => {
			setSavedCards(Array.isArray(nextSavedCards) ? nextSavedCards : []);
		});
	}, []);

	useEffect(() => {
		const controller = new AbortController();

		async function fetchCreatedCards() {
			setIsCreatedCardsLoading(true);
			setCreatedCardsErrorMessage('');

			try {
				const response = await getCards(
					{
						authorId: MY_AUTHOR_ID,
						sort: CARD_SORT.LATEST,
					},
					{ signal: controller.signal }
				);

				setCreatedCards(Array.isArray(response) ? response : []);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setCreatedCardsErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsCreatedCardsLoading(false);
			}
		}

		fetchCreatedCards();

		return () => {
			controller.abort();
		};
	}, []);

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
						<MyInfoCard userId={MY_AUTHOR_ID} />
						<MyAchive userId={MY_AUTHOR_ID} />
					</section>

					<section className="my-main-section" aria-label="저장한 카드">
						<div className="my-main-section-head">
							<h2 className="my-main-section-title">저장한 카드</h2>
							<button type="button" className="my-main-link-button">
								전체 보기 &gt;
							</button>
						</div>
						<div className="my-main-card-grid">
							{!savedCards.length ? <p>저장한 카드가 없습니다.</p> : null}
							{savedCards.map((card) => (
								<InfoCard
									key={card.id ?? `${card.title}-${card.authorNickname}`}
									size="xs"
									card={card}
								/>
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
							{isCreatedCardsLoading ? <p>작성한 카드를 불러오는 중입니다...</p> : null}
							{!isCreatedCardsLoading && createdCardsErrorMessage ? <p>{createdCardsErrorMessage}</p> : null}
							{!isCreatedCardsLoading && !createdCardsErrorMessage && !createdCards.length ? (
								<p>작성한 카드가 없습니다.</p>
							) : null}
							{createdCards.map((card) => (
								<InfoCard key={card.id} size="xs" card={card} />
							))}
						</div>
					</section>

					<section className="my-main-bottom-grid" aria-label="설정 및 도움말">
						<div className="my-main-bottom-left">
							<Settings />
						</div>
						<div className="my-main-bottom-right">
							<InterestTopic userId={MY_AUTHOR_ID} />
							<Help />
						</div>
					</section>
				</main>
			</div>
		</div>
	);
}

export default MyMain;