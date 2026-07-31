import './InfoPostMain.css';
import { useState } from 'react';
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
import { getApiErrorMessage } from '../../api/httpClient';
import { publishCard, startAiReview } from '../../api/infoPostApi';

function formatPriceRange(min, max) {
	if (typeof min !== 'number' || typeof max !== 'number') {
		return '-';
	}

	return `₩${min.toLocaleString('ko-KR')} ~ ₩${max.toLocaleString('ko-KR')}`;
}

function mapEvidenceTone(level) {
	switch (level) {
		case 'HIGH':
			return 'positive';
		case 'MEDIUM':
			return 'warning';
		case 'LOW':
			return 'danger';
		default:
			return 'warning';
	}
}

function mapRiskTone(level) {
	switch (level) {
		case 'LOW':
			return 'positive';
		case 'MEDIUM':
			return 'warning';
		case 'HIGH':
			return 'danger';
		default:
			return 'warning';
	}
}

function toLevelText(level) {
	if (typeof level !== 'string' || !level.trim()) {
		return 'N/A';
	}

	return level.trim();
}

function buildAiExamItems(aiReviewResult) {
	if (!aiReviewResult) {
		return undefined;
	}

	return [
		{
			id: 'evidence',
			title: '근거 연결성',
			description: `[${toLevelText(aiReviewResult.evidenceRelevanceLevel)}] ${aiReviewResult.evidenceRelevanceComment || '-'}`,
			tone: mapEvidenceTone(aiReviewResult.evidenceRelevanceLevel),
		},
		{
			id: 'missing',
			title: '누락 변수',
			description: `[${toLevelText(aiReviewResult.missingVariableLevel)}] ${aiReviewResult.missingVariableComment || '-'}`,
			tone: mapRiskTone(aiReviewResult.missingVariableLevel),
		},
		{
			id: 'counter',
			title: '반대 논리',
			description: `[${toLevelText(aiReviewResult.counterargumentLevel)}] ${aiReviewResult.counterargumentComment || '-'}`,
			tone: mapRiskTone(aiReviewResult.counterargumentLevel),
		},
	];
}

function InfoPostMain() {
	const [postDraft, setPostDraft] = useState(null);
	const [price, setPrice] = useState(25000);
	const [isAiReviewLoading, setIsAiReviewLoading] = useState(false);
	const [isPublishLoading, setIsPublishLoading] = useState(false);
	const [actionMessage, setActionMessage] = useState('');
	const [aiReviewResult, setAiReviewResult] = useState(null);

	const handleStartAiReview = async () => {
		if (isAiReviewLoading || isPublishLoading) {
			return;
		}

		setIsAiReviewLoading(true);
		setActionMessage('AI 검토 요청 중입니다...');

		try {
			const cardId = Number(postDraft?.cardId);

			if (!Number.isInteger(cardId) || cardId <= 0) {
				setActionMessage('먼저 초안 저장을 완료해 카드 ID를 생성해 주세요.');
				return;
			}

			const result = await startAiReview(cardId);
			setAiReviewResult(result);

			if (result?.status === 'PASSED') {
				setActionMessage('AI 검토가 완료되었습니다. PASSED 결과를 확인해 주세요.');
			} else if (result?.status === 'FAILED') {
				setActionMessage('AI 검토가 완료되었습니다. FAILED 결과를 확인해 주세요.');
			} else {
				setActionMessage('AI 검토가 완료되었습니다.');
			}
		} catch (error) {
			setAiReviewResult(null);
			setActionMessage(`AI 검토 요청 실패: ${getApiErrorMessage(error)}`);
		} finally {
			setIsAiReviewLoading(false);
		}
	};

	const handlePublishCard = async () => {
		if (isAiReviewLoading || isPublishLoading) {
			return;
		}

		setIsPublishLoading(true);
		setActionMessage('카드 발행 요청 중입니다...');

		try {
			const cardId = Number(postDraft?.cardId);

			if (!Number.isInteger(cardId) || cardId <= 0) {
				setActionMessage('먼저 초안 저장을 완료해 카드 ID를 생성해 주세요.');
				return;
			}

			await publishCard(cardId);

			setActionMessage('카드 발행 요청을 완료했습니다.');
		} catch (error) {
			setActionMessage(`카드 발행 실패: ${getApiErrorMessage(error)}`);
		} finally {
			setIsPublishLoading(false);
		}
	};

	const aiExamTitle = aiReviewResult?.status ? `AI 검토 결과 (${aiReviewResult.status})` : 'AI 검토 결과';
	const aiExamPriceRange = formatPriceRange(aiReviewResult?.recommendedPriceMin, aiReviewResult?.recommendedPriceMax);
	const aiExamItems = buildAiExamItems(aiReviewResult);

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
							<Post onDraftChange={setPostDraft} />
						</div>

						<aside className="info-post-side-panel" aria-label="정보 발행 보조 카드">
							<WarningCard />
							<TestCard />
							<AIExamCard title={aiExamTitle} priceRange={aiExamPriceRange} items={aiExamItems} />
							<PriceSetting cardId={postDraft?.cardId} price={price} onPriceChange={setPrice} />
						</aside>
					</section>

					<div className="info-post-actions" aria-label="정보 발행 액션 버튼">
						<button
							type="button"
							className="info-post-action-btn info-post-action-btn-ai"
							onClick={handleStartAiReview}
							disabled={isAiReviewLoading || isPublishLoading}
						>
							<img src={twinkleIcon} alt="" aria-hidden="true" />
							<span>{isAiReviewLoading ? 'AI 검토 요청 중...' : 'AI 검토 시작'}</span>
						</button>
						<button
							type="button"
							className="info-post-action-btn info-post-action-btn-post"
							onClick={handlePublishCard}
							disabled={isAiReviewLoading || isPublishLoading}
						>
							<img src={nowPostIcon} alt="" aria-hidden="true" />
							<span>{isPublishLoading ? '카드 발행 요청 중...' : '카드 발행'}</span>
						</button>
					</div>
					{actionMessage && (
						<p aria-live="polite" style={{ margin: '8px 0 0', fontSize: '13px', color: '#4f5d75' }}>
							{actionMessage}
						</p>
					)}
				</main>
			</div>
		</div>
	);
}

export default InfoPostMain;
