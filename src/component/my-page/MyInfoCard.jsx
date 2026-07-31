import './MyInfoCard.css';
import BigProfileImg from '../../assets/icon/my-page/BigProfileImg.svg';

function MyInfoCard() {
	return (
		<section className="my-info-card" aria-label="내 프로필 카드">
			<div className="my-info-card-header">
				<img className="my-info-card-avatar" src={BigProfileImg} alt="프로필 이미지" />

				<div className="my-info-card-user-block">
					<div className="my-info-card-name-row">
						<h2 className="my-info-card-name">이지훈</h2>
						<span className="my-info-card-verified" aria-label="인증됨">
							<svg viewBox="0 0 15 15" aria-hidden="true" focusable="false">
								<path
									d="M7.5 1.25C4.05 1.25 1.25 4.05 1.25 7.5C1.25 10.95 4.05 13.75 7.5 13.75C10.95 13.75 13.75 10.95 13.75 7.5C13.75 4.05 10.95 1.25 7.5 1.25ZM6.38 10.2L3.94 7.76L4.82 6.88L6.38 8.43L10.18 4.64L11.06 5.52L6.38 10.2Z"
									fill="currentColor"
								/>
							</svg>
						</span>
					</div>

					<p className="my-info-card-email">jihoon.lee@signal.io</p>
				</div>
			</div>

			<div className="my-info-card-badges" aria-label="회원 상태">
				<span className="my-info-card-badge my-info-card-badge-verified">인증회원</span>
				<span className="my-info-card-badge my-info-card-badge-author">발행 작가</span>
			</div>

			<p className="my-info-card-meta">2024.03.12 가입 · 서울, 대한민국</p>

			<button type="button" className="my-info-card-edit-button">
				프로필 수정
			</button>
		</section>
	);
}

export default MyInfoCard;
