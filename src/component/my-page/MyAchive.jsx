import './MyAchive.css';
import { useEffect, useMemo, useState } from 'react';
import myAchieveIcon from '../../assets/icon/my-page/MyAchieveIcon.svg';
import { getCreatorProfile } from '../../api/creatorProfileApi';
import { getApiErrorMessage } from '../../api/httpClient';

const TREND_LABELS = {
	UP: '상승세',
	DOWN: '하락세',
	FLAT: '보합',
};

function formatPercent(value) {
	if (typeof value !== 'number' || Number.isNaN(value)) {
		return '-';
	}

	const hasFraction = Math.abs(value % 1) > 0;
	return `${value.toFixed(hasFraction ? 1 : 0)}%`;
}

function formatScore(value) {
	if (typeof value !== 'number' || Number.isNaN(value)) {
		return '-';
	}

	return `${Math.round(value)}점`;
}

function formatCount(value) {
	if (typeof value !== 'number' || Number.isNaN(value)) {
		return '-';
	}

	return `${value}건`;
}

function getTrendLabel(trend) {
	return TREND_LABELS[trend] ?? '정보 없음';
}

function MyAchive({ userId }) {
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

	const stats = useMemo(
		() => [
			{ value: formatPercent(profile?.averageScore), label: '적중률' },
			{ value: formatScore(profile?.sourceReliability), label: '평균 신뢰도' },
			{ value: formatCount(profile?.totalEvaluatedCount), label: '누적 반영 건수' },
			{ value: getTrendLabel(profile?.trend), label: '최근 성과 상태' },
		],
		[profile]
	);

	return (
		<section className="my-achive" aria-label="작성자 성과">
			<header className="my-achive__header">
				<img className="my-achive__icon" src={myAchieveIcon} alt="" aria-hidden="true" />
				<h2 className="my-achive__title">작성자 성과</h2>
			</header>

			{isLoading ? <p>성과 지표를 불러오는 중입니다...</p> : null}
			{!isLoading && errorMessage ? <p>{errorMessage}</p> : null}

			<div className="my-achive__grid" role="list" aria-label="작성자 성과 지표">
				{stats.map((item) => (
					<article className="my-achive__card" role="listitem" key={item.label}>
						<strong className="my-achive__value">{item.value}</strong>
						<p className="my-achive__label">{item.label}</p>
					</article>
				))}
			</div>
		</section>
	);
}

export default MyAchive;
