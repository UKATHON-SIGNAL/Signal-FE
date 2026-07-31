import './MyInfoCard.css';
import { useEffect, useMemo, useState } from 'react';
import BigProfileImg from '../../assets/icon/my-page/BigProfileImg.svg';
import { getApiErrorMessage } from '../../api/httpClient';
import { getUserProfile } from '../../api/usersApi';

function formatJoinedAt(joinedAt) {
	if (!joinedAt) {
		return '-';
	}

	const date = new Date(joinedAt);

	if (Number.isNaN(date.getTime())) {
		return '-';
	}

	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');

	return `${year}.${month}.${day}`;
}

function MyInfoCard({ userId = 1 }) {
	const [profile, setProfile] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState('');

	useEffect(() => {
		const controller = new AbortController();

		async function fetchUserProfile() {
			setIsLoading(true);
			setErrorMessage('');

			try {
				const response = await getUserProfile(userId, { signal: controller.signal });
				setProfile(response ?? null);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setErrorMessage(getApiErrorMessage(error));
			} finally {
				setIsLoading(false);
			}
		}

		fetchUserProfile();

		return () => {
			controller.abort();
		};
	}, [userId]);

	const joinedAtLabel = useMemo(() => formatJoinedAt(profile?.joinedAt), [profile?.joinedAt]);
	const nickname = profile?.nickname || '이름 없음';
	const email = profile?.email || '이메일 정보 없음';
	const profileImageUrl = profile?.profileImageUrl || BigProfileImg;

	return (
		<section className="my-info-card" aria-label="내 프로필 카드">
			{isLoading ? <p className="my-info-card-meta">프로필 정보를 불러오는 중입니다...</p> : null}
			{!isLoading && errorMessage ? <p className="my-info-card-meta">{errorMessage}</p> : null}

			<div className="my-info-card-header">
				<img className="my-info-card-avatar" src={profileImageUrl} alt="프로필 이미지" />

				<div className="my-info-card-user-block">
					<div className="my-info-card-name-row">
						<h2 className="my-info-card-name">{nickname}</h2>
						<span className="my-info-card-verified" aria-label="인증됨">
							<svg viewBox="0 0 15 15" aria-hidden="true" focusable="false">
								<path
									d="M7.5 1.25C4.05 1.25 1.25 4.05 1.25 7.5C1.25 10.95 4.05 13.75 7.5 13.75C10.95 13.75 13.75 10.95 13.75 7.5C13.75 4.05 10.95 1.25 7.5 1.25ZM6.38 10.2L3.94 7.76L4.82 6.88L6.38 8.43L10.18 4.64L11.06 5.52L6.38 10.2Z"
									fill="currentColor"
								/>
							</svg>
						</span>
					</div>

					<p className="my-info-card-email">{email}</p>
				</div>
			</div>

			<div className="my-info-card-badges" aria-label="회원 상태">
				<span className="my-info-card-badge my-info-card-badge-verified">인증회원</span>
				<span className="my-info-card-badge my-info-card-badge-author">발행 작가</span>
			</div>

			<p className="my-info-card-meta">{joinedAtLabel} 가입</p>

			<button type="button" className="my-info-card-edit-button">
				프로필 수정
			</button>
		</section>
	);
}

export default MyInfoCard;
