import './InfoPostMain.css';
import Aside from '../element/Aside';
import Header from '../element/Header';
import PostSteps from './PostSteps';
import Post from './Post';
import WarningCard from './WarningCard';
import TestCard from './TestCard';
import AIExamCard from './AIExamCard';
import PriceSetting from './PriceSetting';
import twinkleIcon from '../../assets/icon/TwinkleIcon.svg';
import nowPostIcon from '../../assets/icon/info-post-page/NowPostIcon.svg';

function InfoPostMain() {
	return (
		<div className="info-post-screen">
			<Header />

			<div className="info-post-body">
				<Aside />

				<main className="info-post-content" aria-label="정보 카드 발행">
					<section className="info-post-intro" aria-label="정보 카드 발행 페이지 안내">
						<h1 className="info-post-title">정보 카드 발행</h1>
						<p className="info-post-description">
							작성자는 리서치 카드를 제출하면 AI 검토를 거쳐 추천가 범위를 받고, 최종 고정 판매가를 설정합니다.
						</p>
					</section>

					<PostSteps currentStep={1} />

					<section className="info-post-layout" aria-label="정보 발행 작성 영역">
						<div className="info-post-main-panel">
							<Post />
						</div>

						<aside className="info-post-side-panel" aria-label="정보 발행 보조 카드">
							<WarningCard />
							<TestCard />
							<AIExamCard />
							<PriceSetting />
						</aside>
					</section>

					<div className="info-post-actions" aria-label="정보 발행 액션 버튼">
						<button type="button" className="info-post-action-btn info-post-action-btn-ai">
							<img src={twinkleIcon} alt="" aria-hidden="true" />
							<span>AI 검토 시작</span>
						</button>
						<button type="button" className="info-post-action-btn info-post-action-btn-post">
							<img src={nowPostIcon} alt="" aria-hidden="true" />
							<span>카드 발행</span>
						</button>
					</div>
				</main>
			</div>
		</div>
	);
}

export default InfoPostMain;
