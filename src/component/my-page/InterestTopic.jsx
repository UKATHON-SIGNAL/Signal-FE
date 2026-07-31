import { useEffect, useMemo, useState } from 'react';
import './InterestTopic.css';
import { addUserInterest, deleteUserInterest, getUserInterests } from '../../api/interestsApi';
import { getApiErrorMessage } from '../../api/httpClient';
import { getTopics } from '../../api/topicsApi';

const CATEGORY_TONE_BY_KEYWORD = [
	{ keyword: '거시', tone: 'macro' },
	{ keyword: '경제', tone: 'macro' },
	{ keyword: '테크', tone: 'tech' },
	{ keyword: 'AI', tone: 'tech' },
	{ keyword: '전기차', tone: 'ev' },
	{ keyword: '반도체', tone: 'chip' },
	{ keyword: '에너지', tone: 'energy' },
];

function InterestTopic({ userId = 1 }) {
	const [topics, setTopics] = useState([]);
	const [availableTopics, setAvailableTopics] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState('');
	const [selectedTopicId, setSelectedTopicId] = useState('');
	const [isSaving, setIsSaving] = useState(false);
	const [deletingTopicId, setDeletingTopicId] = useState(null);
	const [saveMessage, setSaveMessage] = useState('');
	const [saveMessageTone, setSaveMessageTone] = useState('info');

	useEffect(() => {
		const controller = new AbortController();

		async function fetchInterestTopics() {
			setIsLoading(true);
			setErrorMessage('');

			try {
				const [interestsResult, topicsResult] = await Promise.allSettled([
					getUserInterests(userId, { signal: controller.signal }),
					getTopics({}, { signal: controller.signal }),
				]);

				if (interestsResult.status === 'fulfilled') {
					setTopics(Array.isArray(interestsResult.value) ? interestsResult.value : []);
				} else {
					setTopics([]);
				}

				if (topicsResult.status === 'fulfilled') {
					setAvailableTopics(Array.isArray(topicsResult.value) ? topicsResult.value : []);
				} else {
					setAvailableTopics([]);
				}

				if (interestsResult.status === 'rejected' && topicsResult.status === 'rejected') {
					setErrorMessage(getApiErrorMessage(interestsResult.reason));
				}
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsLoading(false);
			}
		}

		fetchInterestTopics();

		return () => {
			controller.abort();
		};
	}, [userId]);

	const normalizedTopics = useMemo(() => {
		const normalizedFromInterests = topics.map((topic) => ({
			topicId: topic?.topicId,
			topicName: topic?.topicName || '',
			categoryName: topic?.categoryName || '',
			source: 'interest',
		}));

		const normalizedFromAllTopics = availableTopics.map((topic) => ({
			topicId: topic?.id,
			topicName: topic?.topicName || '',
			categoryName: topic?.categoryId ? `카테고리 #${topic.categoryId}` : '',
			source: 'topics',
		}));

		const merged = [...normalizedFromInterests, ...normalizedFromAllTopics];
		const uniqueById = new Map();

		merged.forEach((topic) => {
			if (!topic?.topicId || !topic?.topicName) {
				return;
			}

			if (!uniqueById.has(topic.topicId)) {
				uniqueById.set(topic.topicId, topic);
			}
		});

		return Array.from(uniqueById.values()).map((topic) => {
			const keywordBasis = `${topic.categoryName} ${topic.topicName}`;
			const matched = CATEGORY_TONE_BY_KEYWORD.find(({ keyword }) => keywordBasis.includes(keyword));

			return {
				...topic,
				tone: matched?.tone || 'default',
			};
		});
	}, [topics, availableTopics]);

	useEffect(() => {
		if (!normalizedTopics.length) {
			setSelectedTopicId('');
			return;
		}

		const hasSelected = normalizedTopics.some((topic) => String(topic.topicId) === selectedTopicId);

		if (!hasSelected) {
			setSelectedTopicId(String(normalizedTopics[0].topicId));
		}
	}, [normalizedTopics, selectedTopicId]);

	const selectedTopic = normalizedTopics.find((topic) => String(topic.topicId) === selectedTopicId);

	const savedTopics = useMemo(
		() =>
			topics
				.map((topic) => {
					const topicId = topic?.topicId ?? topic?.id;
					const topicName = topic?.topicName || '';
					const categoryName = topic?.categoryName || '';
					const keywordBasis = `${categoryName} ${topicName}`;
					const matched = CATEGORY_TONE_BY_KEYWORD.find(({ keyword }) => keywordBasis.includes(keyword));

					return {
						topicId,
						topicName,
						categoryName,
						tone: matched?.tone || 'default',
					};
				})
				.filter((topic) => topic.topicId && topic.topicName),
		[topics]
	);

	async function handleTopicSelectChange(event) {
		const nextSelectedTopicId = event.target.value;
		setSelectedTopicId(nextSelectedTopicId);
		setSaveMessage('');

		const parsedTopicId = Number(nextSelectedTopicId);

		if (!Number.isInteger(parsedTopicId) || parsedTopicId <= 0) {
			return;
		}

		const alreadySaved = topics.some((topic) => {
			const topicId = topic?.topicId ?? topic?.id;
			return Number(topicId) === parsedTopicId;
		});

		if (alreadySaved) {
			setSaveMessageTone('info');
			setSaveMessage('이미 저장된 관심 주제입니다.');
			return;
		}

		setIsSaving(true);

		try {
			const createdTopic = await addUserInterest(userId, parsedTopicId);
			const fallbackTopic = normalizedTopics.find((topic) => Number(topic.topicId) === parsedTopicId);

			setTopics((previousTopics) => {
				const hasSameTopic = previousTopics.some((topic) => {
					const topicId = topic?.topicId ?? topic?.id;
					return Number(topicId) === parsedTopicId;
				});

				if (hasSameTopic) {
					return previousTopics;
				}

				return [
					...previousTopics,
					{
						topicId: createdTopic?.topicId ?? createdTopic?.id ?? parsedTopicId,
						topicName: createdTopic?.topicName || fallbackTopic?.topicName || `토픽 #${parsedTopicId}`,
						categoryName: createdTopic?.categoryName || fallbackTopic?.categoryName || '',
					},
				];
			});

			setSaveMessageTone('success');
			setSaveMessage('관심 주제가 저장되었습니다.');
		} catch (error) {
			setSaveMessageTone('error');
			setSaveMessage(getApiErrorMessage(error));
		} finally {
			setIsSaving(false);
		}
	}

	async function handleDeleteInterestTopic(topicId) {
		const parsedTopicId = Number(topicId);

		if (!Number.isInteger(parsedTopicId) || parsedTopicId <= 0 || deletingTopicId === parsedTopicId) {
			return;
		}

		setDeletingTopicId(parsedTopicId);
		setSaveMessage('');

		try {
			await deleteUserInterest(userId, parsedTopicId);

			setTopics((previousTopics) =>
				previousTopics.filter((topic) => {
					const currentTopicId = topic?.topicId ?? topic?.id;
					return Number(currentTopicId) !== parsedTopicId;
				})
			);

			setSaveMessageTone('success');
			setSaveMessage('관심 주제가 삭제되었습니다.');
		} catch (error) {
			setSaveMessageTone('error');
			setSaveMessage(getApiErrorMessage(error));
		} finally {
			setDeletingTopicId(null);
		}
	}

	return (
		<section className="interest-topic-card" aria-label="관심 주제">
			<div className="interest-topic-head">
				<h2 className="interest-topic-title">관심 주제</h2>
			</div>

			<div className="interest-topic-body">
				{isLoading ? <p className="interest-topic-message">관심 주제를 불러오는 중입니다...</p> : null}
				{!isLoading && errorMessage ? <p className="interest-topic-message">{errorMessage}</p> : null}
				{!isLoading && !errorMessage && !normalizedTopics.length ? (
					<p className="interest-topic-message">등록된 관심 주제가 없습니다.</p>
				) : null}

				{!isLoading && !errorMessage && normalizedTopics.length ? (
					<>
						<p className="interest-topic-meta">총 {normalizedTopics.length}개의 주제를 선택할 수 있습니다.</p>
						<label className="interest-topic-select-label" htmlFor="interest-topic-select">
							주제 선택
						</label>
						<select
							id="interest-topic-select"
							className="interest-topic-select"
							value={selectedTopicId}
							onChange={handleTopicSelectChange}
							disabled={isSaving}
						>
							{normalizedTopics.map((topic, index) => (
								<option key={topic.topicId ?? `${topic.topicName}-${index}`} value={String(topic.topicId)}>
									{topic.topicName}
								</option>
							))}
						</select>

						{isSaving ? <p className="interest-topic-feedback interest-topic-feedback-info">저장 중입니다...</p> : null}
						{!isSaving && saveMessage ? (
							<p className={`interest-topic-feedback interest-topic-feedback-${saveMessageTone}`}>{saveMessage}</p>
						) : null}

						{selectedTopic ? (
							<div className="interest-topic-preview" aria-live="polite">
								<span className={`interest-topic-chip interest-topic-chip-${selectedTopic.tone}`}>
									{selectedTopic.topicName}
								</span>
								{selectedTopic.source === 'interest' ? (
									<span className="interest-topic-source">내 관심 주제</span>
								) : null}
								{selectedTopic.categoryName ? (
									<p className="interest-topic-category">카테고리: {selectedTopic.categoryName}</p>
								) : null}
							</div>
						) : null}

						<div className="interest-topic-saved">
							<p className="interest-topic-saved-title">저장된 관심 주제</p>
							{savedTopics.length ? (
								<ul className="interest-topic-saved-list" aria-label="저장된 관심 주제 목록">
									{savedTopics.map((topic, index) => (
										<li key={topic.topicId ?? `${topic.topicName}-${index}`}>
											<div className={`interest-topic-saved-chip interest-topic-chip-${topic.tone}`}>
												<span className="interest-topic-saved-chip-label">{topic.topicName}</span>
												<button
													type="button"
													className="interest-topic-remove-button"
													onClick={() => handleDeleteInterestTopic(topic.topicId)}
													disabled={deletingTopicId === Number(topic.topicId)}
													aria-label={`${topic.topicName} 관심 주제 삭제`}
												>
													{deletingTopicId === Number(topic.topicId) ? '...' : '삭제'}
												</button>
											</div>
										</li>
									))}
								</ul>
							) : (
								<p className="interest-topic-message">아직 저장된 관심 주제가 없습니다.</p>
							)}
						</div>
					</>
				) : null}
			</div>
		</section>
	);
}

export default InterestTopic;
