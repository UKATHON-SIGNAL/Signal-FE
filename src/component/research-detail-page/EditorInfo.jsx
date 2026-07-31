import { useEffect, useMemo, useState } from 'react';
import './EditorInfo.css';
import { getCreatorProfile } from '../../api/creatorProfileApi';
import { getApiErrorMessage } from '../../api/httpClient';

const DEFAULT_STATS = [
	{ id: 'hit-rate', value: '89.2%', label: '적중률' },
	{ id: 'published-cards', value: '62건', label: '발행 카드' },
];

function EditorInfo({
	className = '',
	title = '작성자 정보',
	provider = 'Macro Lab',
	role = '거시경제 전문 애널리스트',
	initial = 'M',
	stats = DEFAULT_STATS,
	userId,
}) {
	const [profile, setProfile] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');

	useEffect(() => {
		if (!Number.isFinite(Number(userId))) {
			setProfile(null);
			setIsLoading(false);
			setErrorMessage('');
			return;
		}

		const controller = new AbortController();

		async function fetchCreatorProfile() {
			setIsLoading(true);
			setErrorMessage('');

			try {
				const response = await getCreatorProfile(userId, { signal: controller.signal });
				setProfile(response);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setProfile(null);
				setErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsLoading(false);
			}
		}

		fetchCreatorProfile();

		return () => {
			controller.abort();
		};
	}, [userId]);

	const resolvedRole = profile?.bio || role;
	const resolvedStats = useMemo(() => {
		if (!profile) {
			return stats;
		}

		const averageScoreLabel =
			typeof profile.averageScore === 'number' && !Number.isNaN(profile.averageScore)
				? `${profile.averageScore.toFixed(1)}%`
				: '-';
		const publishedCountLabel =
			typeof profile.totalPublishedCount === 'number' && !Number.isNaN(profile.totalPublishedCount)
				? `${profile.totalPublishedCount}건`
				: '-';

		return [
			{ id: 'hit-rate', value: averageScoreLabel, label: '적중률' },
			{ id: 'published-cards', value: publishedCountLabel, label: '발행 카드' },
		];
	}, [profile, stats]);

	return (
		<section className={`editor-info ${className}`.trim()} aria-label={title}>
			<h2 className="editor-info__title">{title}</h2>

			<div className="editor-info__author-row">
				<span className="editor-info__avatar" aria-hidden="true">
					{initial}
				</span>

				<div className="editor-info__author-text">
					<strong className="editor-info__name">{provider}</strong>
					<p className="editor-info__role">{resolvedRole}</p>
				</div>
			</div>

			{isLoading ? <p>작성자 정보를 불러오는 중입니다...</p> : null}
			{!isLoading && errorMessage ? <p>{errorMessage}</p> : null}

			<ul className="editor-info__stats" aria-label="작성자 성과 지표">
				{resolvedStats.map((item) => (
					<li key={item.id} className="editor-info__stat-item">
						<strong className="editor-info__stat-value">{item.value}</strong>
						<span className="editor-info__stat-label">{item.label}</span>
					</li>
				))}
			</ul>
		</section>
	);
}

export default EditorInfo;
