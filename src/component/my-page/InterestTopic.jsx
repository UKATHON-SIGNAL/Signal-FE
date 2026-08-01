import { useEffect, useMemo, useState } from 'react';
import './InterestTopic.css';
import { addUserInterest, deleteUserInterest, getUserInterests } from '../../api/interestsApi';
import { getCategories } from '../../api/categoriesApi';
import { getApiErrorMessage } from '../../api/httpClient';

const CATEGORY_TONE_BY_KEYWORD = [
	{ keyword: '거시', tone: 'macro' },
	{ keyword: '경제', tone: 'macro' },
	{ keyword: '테크', tone: 'tech' },
	{ keyword: 'AI', tone: 'tech' },
	{ keyword: '전기차', tone: 'ev' },
	{ keyword: '반도체', tone: 'chip' },
	{ keyword: '에너지', tone: 'energy' },
];

function getInterestId(item) {
	return item?.topicId ?? item?.id ?? item?.categoryId ?? item?.category?.id;
}

function getInterestName(item) {
	return item?.topicName || item?.categoryName || item?.name || item?.title || '';
}

function getInterestCategoryName(item) {
	if (item?.categoryName) {
		return item.categoryName;
	}

	if (item?.category?.name) {
		return item.category.name;
	}

	if (item?.categoryId) {
		return `카테고리 #${item.categoryId}`;
	}

	return '';
}

function extractCollectionPayload(payload, candidates = []) {
	if (Array.isArray(payload)) {
		return payload;
	}

	if (!payload || typeof payload !== 'object') {
		return [];
	}

	for (const key of candidates) {
		if (Array.isArray(payload[key])) {
			return payload[key];
		}
	}

	if (Array.isArray(payload.data)) {
		return payload.data;
	}

	if (Array.isArray(payload.content)) {
		return payload.content;
	}

	if (Array.isArray(payload.items)) {
		return payload.items;
	}

	return [];
}

function findArrayByKeys(payload, keys = []) {
	if (!payload || typeof payload !== 'object') {
		return [];
	}

	const containers = [payload];

	if (payload.data && typeof payload.data === 'object' && !Array.isArray(payload.data)) {
		containers.push(payload.data);
	}

	if (payload.content && typeof payload.content === 'object' && !Array.isArray(payload.content)) {
		containers.push(payload.content);
	}

	for (const container of containers) {
		for (const key of keys) {
			if (Array.isArray(container?.[key])) {
				return container[key];
			}
		}
	}

	return [];
}

function toCategoryOption(item) {
	const id = Number(item?.categoryId ?? item?.id ?? item?.topicId);
	const label = item?.categoryName || item?.name || item?.topicName || item?.title || '';

	if (!Number.isInteger(id) || id <= 0 || !label) {
		return null;
	}

	return {
		id,
		label,
	};
}

function extractInterestItems(payload) {
	if (Array.isArray(payload)) {
		return payload;
	}

	const interests = findArrayByKeys(payload, ['interests', 'userInterests', 'items']);

	if (interests.length) {
		return interests;
	}

	return extractCollectionPayload(payload, ['items', 'data']);
}

function extractCategoryOptions(payload) {
	const explicitOptions = findArrayByKeys(payload, ['allCategories', 'availableCategories', 'categoryOptions', 'categories']);
	const fromExplicitOptions = explicitOptions.map(toCategoryOption).filter(Boolean);

	if (fromExplicitOptions.length) {
		return fromExplicitOptions;
	}

	const inferredFromInterests = extractInterestItems(payload).map(toCategoryOption).filter(Boolean);
	return inferredFromInterests;
}

function InterestTopic({ userId = 1 }) {
	const [topics, setTopics] = useState([]);
	const [categoryOptions, setCategoryOptions] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState('');
	const [newCategoryId, setNewCategoryId] = useState('');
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
				const [interestsResult, categoriesResult] = await Promise.allSettled([
					getUserInterests(userId, { signal: controller.signal }),
					getCategories({ signal: controller.signal }),
				]);

				if (interestsResult.status === 'fulfilled') {
					setTopics(extractInterestItems(interestsResult.value));
				} else {
					setTopics([]);
				}

				if (categoriesResult.status === 'fulfilled') {
					const categoriesPayload = extractCollectionPayload(categoriesResult.value, ['categories', 'items', 'data']);
					setCategoryOptions(categoriesPayload.map(toCategoryOption).filter(Boolean));
				} else if (interestsResult.status === 'fulfilled') {
					setCategoryOptions(extractCategoryOptions(interestsResult.value));
				} else {
					setCategoryOptions([]);
				}

				if (interestsResult.status === 'rejected' && categoriesResult.status === 'rejected') {
					setErrorMessage(getApiErrorMessage(interestsResult.reason));
				}
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setTopics([]);
				setCategoryOptions([]);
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
			topicId: getInterestId(topic),
			topicName: getInterestName(topic),
			categoryName: getInterestCategoryName(topic),
			source: 'interest',
		}));
		const uniqueById = new Map();

		normalizedFromInterests.forEach((topic) => {
			if (topic?.topicId === undefined || topic?.topicId === null || !topic?.topicName) {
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
	}, [topics]);

	const parsedNewCategoryId = Number(newCategoryId);
	const isNewCategoryIdValid = Number.isInteger(parsedNewCategoryId) && parsedNewCategoryId > 0;
	const isNewCategoryAlreadySaved = topics.some((topic) => Number(getInterestId(topic)) === parsedNewCategoryId);

	const savedTopics = useMemo(
		() =>
			topics
				.map((topic) => {
					const topicId = getInterestId(topic);
					const topicName = getInterestName(topic);
					const categoryName = getInterestCategoryName(topic);
					const keywordBasis = `${categoryName} ${topicName}`;
					const matched = CATEGORY_TONE_BY_KEYWORD.find(({ keyword }) => keywordBasis.includes(keyword));

					return {
						topicId,
						topicName,
						categoryName,
						tone: matched?.tone || 'default',
					};
				})
				.filter((topic) => topic.topicId !== undefined && topic.topicId !== null && topic.topicName),
		[topics]
	);

	const selectableCategoryOptions = useMemo(() => {
		const optionById = new Map(categoryOptions.map((option) => [option.id, option]));

		savedTopics.forEach((topic) => {
			const id = Number(topic.topicId);

			if (!Number.isInteger(id) || id <= 0 || optionById.has(id)) {
				return;
			}

			optionById.set(id, {
				id,
				label: topic.categoryName || topic.topicName || `카테고리 #${id}`,
			});
		});

		return Array.from(optionById.values()).sort((a, b) => a.id - b.id);
	}, [categoryOptions, savedTopics]);

	useEffect(() => {
		if (!selectableCategoryOptions.length) {
			setNewCategoryId('');
			return;
		}

		const hasSelected = selectableCategoryOptions.some((option) => String(option.id) === newCategoryId);

		if (!hasSelected) {
			setNewCategoryId(String(selectableCategoryOptions[0].id));
		}
	}, [newCategoryId, selectableCategoryOptions]);

	function handleNewCategoryIdChange(event) {
		setNewCategoryId(event.target.value);
		setSaveMessage('');
	}

	async function handleAddInterestTopic() {
		if (!isNewCategoryIdValid) {
			setSaveMessageTone('error');
			setSaveMessage('추가할 관심 카테고리를 선택해주세요.');
			return;
		}

		if (isNewCategoryAlreadySaved) {
			setSaveMessageTone('info');
			setSaveMessage('이미 저장된 관심 카테고리입니다.');
			return;
		}

		setIsSaving(true);

		try {
			const createdTopic = await addUserInterest(userId, parsedNewCategoryId);
			const fallbackTopic = normalizedTopics.find((topic) => Number(topic.topicId) === parsedNewCategoryId);
			const createdCategoryOption = toCategoryOption(createdTopic);

			if (createdCategoryOption) {
				setCategoryOptions((previousOptions) => {
					if (previousOptions.some((option) => option.id === createdCategoryOption.id)) {
						return previousOptions;
					}

					return [...previousOptions, createdCategoryOption].sort((a, b) => a.id - b.id);
				});
			}

			setTopics((previousTopics) => {
				const hasSameTopic = previousTopics.some((topic) => Number(getInterestId(topic)) === parsedNewCategoryId);

				if (hasSameTopic) {
					return previousTopics;
				}

				const createdTopicId =
					getInterestId(createdTopic) ??
					fallbackTopic?.topicId ??
					parsedNewCategoryId;
				const createdTopicName =
					getInterestName(createdTopic) ||
					fallbackTopic?.topicName ||
					`카테고리 #${parsedNewCategoryId}`;
				const createdCategoryName =
					getInterestCategoryName(createdTopic) ||
					fallbackTopic?.categoryName ||
					'';

				return [
					...previousTopics,
					{
						topicId: createdTopicId,
						topicName: createdTopicName,
						categoryName: createdCategoryName,
					},
				];
			});

			setSaveMessageTone('success');
			setSaveMessage('관심 카테고리가 저장되었습니다.');
			setNewCategoryId('');
		} catch (error) {
			setSaveMessageTone('error');
			setSaveMessage(getApiErrorMessage(error));
		} finally {
			setIsSaving(false);
		}
	}

	async function handleDeleteInterestTopic(categoryId) {
		const parsedCategoryId = Number(categoryId);

		if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0 || deletingTopicId === parsedCategoryId) {
			return;
		}

		setDeletingTopicId(parsedCategoryId);
		setSaveMessage('');

		try {
			await deleteUserInterest(userId, parsedCategoryId);

			setTopics((previousTopics) =>
				previousTopics.filter((topic) => {
					const currentTopicId = getInterestId(topic);
					return Number(currentTopicId) !== parsedCategoryId;
				})
			);

			setSaveMessageTone('success');
			setSaveMessage('관심 카테고리가 삭제되었습니다.');
		} catch (error) {
			setSaveMessageTone('error');
			setSaveMessage(getApiErrorMessage(error));
		} finally {
			setDeletingTopicId(null);
		}
	}

	return (
		<section className="interest-topic-card" aria-label="관심 카테고리">
			<div className="interest-topic-head">
				<h2 className="interest-topic-title">관심 카테고리</h2>
			</div>

			<div className="interest-topic-body">
				{isLoading ? <p className="interest-topic-message">관심 카테고리를 불러오는 중입니다...</p> : null}
				{!isLoading && errorMessage ? <p className="interest-topic-message">{errorMessage}</p> : null}

				{!isLoading && !errorMessage ? (
					<>
						<p className="interest-topic-meta">등록된 관심 카테고리 {savedTopics.length}개</p>
						<label className="interest-topic-select-label" htmlFor="interest-topic-id-select">
							카테고리 선택
						</label>
						<div className="interest-topic-action-row">
							<select
								id="interest-topic-id-select"
								className="interest-topic-select"
								value={newCategoryId}
								onChange={handleNewCategoryIdChange}
								disabled={isSaving || !selectableCategoryOptions.length}
							>
								{!selectableCategoryOptions.length ? <option value="">선택 가능한 카테고리가 없습니다</option> : null}
								{selectableCategoryOptions.map((option) => (
									<option key={option.id} value={String(option.id)}>
										{option.label}
									</option>
								))}
							</select>
							<button
								type="button"
								className="interest-topic-add-button"
								onClick={handleAddInterestTopic}
								disabled={isSaving || !selectableCategoryOptions.length || !isNewCategoryIdValid || isNewCategoryAlreadySaved}
							>
								+ 관심 카테고리 추가
							</button>
						</div>
						<p className="interest-topic-helper">카테고리를 선택한 뒤 추가 버튼을 눌러 저장하세요.</p>

						{isSaving ? <p className="interest-topic-feedback interest-topic-feedback-info">저장 중입니다...</p> : null}
						{!isSaving && saveMessage ? (
							<p className={`interest-topic-feedback interest-topic-feedback-${saveMessageTone}`}>{saveMessage}</p>
						) : null}

						<div className="interest-topic-saved">
							<p className="interest-topic-saved-title">저장된 관심 카테고리</p>
							{savedTopics.length ? (
								<ul className="interest-topic-saved-list" aria-label="저장된 관심 카테고리 목록">
									{savedTopics.map((topic, index) => (
										<li key={topic.topicId ?? `${topic.topicName}-${index}`}>
											<div className={`interest-topic-saved-chip interest-topic-chip-${topic.tone}`}>
												<span className="interest-topic-saved-chip-label">{topic.topicName}</span>
												<button
													type="button"
													className="interest-topic-remove-button"
													onClick={() => handleDeleteInterestTopic(topic.topicId)}
													disabled={deletingTopicId === Number(topic.topicId)}
													aria-label={`${topic.topicName} 관심 카테고리 삭제`}
												>
													{deletingTopicId === Number(topic.topicId) ? '...' : '삭제'}
												</button>
											</div>
										</li>
									))}
								</ul>
							) : (
								<p className="interest-topic-message">아직 저장된 관심 카테고리가 없습니다.</p>
							)}
						</div>
					</>
				) : null}
			</div>
		</section>
	);
}

export default InterestTopic;
