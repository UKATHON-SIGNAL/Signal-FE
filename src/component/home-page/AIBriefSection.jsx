import './AIBriefSection.css';
import { useEffect, useState } from 'react';
import TwinkleIcon from '../../assets/icon/TwinkleIcon.svg';
import UpIcon from '../../assets/icon/home-page/UpIcon.svg';
import DownIcon from '../../assets/icon/home-page/DownIcon.svg';
import SafetyIcon from '../../assets/icon/SafetyIcon.svg';
import { getTodayBriefing } from '../../api/homeApi';
import { getApiErrorMessage } from '../../api/httpClient';

const FALLBACK_INSIGHTS = [
	{
		label: '반도체 장비 수요 회복 신호',
		tone: 'up',
	},
	{
		label: '글로벌 AI 인프라 투자 확대',
		tone: 'up',
	},
	{
		label: '원자재 가격 변동성 주의',
		tone: 'down',
	},
];

function normalizeBriefingItem(item) {
	if (!item || typeof item.title !== 'string' || !item.title.trim()) {
		return null;
	}

	const tone = item.trend === 'DOWN' ? 'down' : 'up';

	return {
		label: item.title.trim(),
		tone,
	};
}

function AIBriefSection() {
	const [insights, setInsights] = useState(FALLBACK_INSIGHTS);
	const [briefingError, setBriefingError] = useState('');

	useEffect(() => {
		const controller = new AbortController();

		async function fetchTodayBriefing() {
			setBriefingError('');

			try {
				const response = await getTodayBriefing({ signal: controller.signal });
				const nextInsights = (Array.isArray(response) ? response : [])
					.map(normalizeBriefingItem)
					.filter(Boolean)
					.slice(0, 3);

				if (nextInsights.length) {
					setInsights(nextInsights);
					return;
				}

				setInsights(FALLBACK_INSIGHTS);
			} catch (error) {
				if (controller.signal.aborted) {
					return;
				}

				setBriefingError(getApiErrorMessage(error));
				setInsights(FALLBACK_INSIGHTS);
			}
		}

		fetchTodayBriefing();

		return () => {
			controller.abort();
		};
	}, []);

	return (
		<section className="ai-brief" aria-labelledby="ai-brief-title">
			<div className="ai-brief__content">
				<div className="ai-brief__eyebrow">
					<img className="ai-brief__eyebrow-icon" src={TwinkleIcon} alt="" aria-hidden="true" />
					<span>오늘의 AI 브리핑</span>
				</div>

				<h2 id="ai-brief-title" className="ai-brief__title">
					시장 핵심 인사이트 3건을 선별했어요
				</h2>

				<p className="ai-brief__description">
					AI가 신뢰할 수 있는 소스와 논리를 검토하고, 가격을 제안했습니다.
					필요한 정보를 확인해 보세요.
				</p>
			</div>

			<aside className="ai-brief__verification" aria-label="AI 검증 정보">
				<div className="ai-brief__verification-badge">
					<img className="ai-brief__verification-icon" src={SafetyIcon} alt="" aria-hidden="true" />
					<span>AI 검증 완료</span>
				</div>

				<p className="ai-brief__verification-description">
					출처 신뢰도 · 논리 일관성 · 수치 타당성 검토
				</p>

				<a className="ai-brief__verification-link" href="#">
					AI 검증 프로세스 보기 →
				</a>
			</aside>

			<div className="ai-brief__divider" aria-hidden="true" />

			<div className="ai-brief__bottom-row">
				<div className="ai-brief__insights-label">오늘의 주요 인사이트</div>

				<div className="ai-brief__insights" role="list" aria-label="오늘의 주요 인사이트 목록">
					{insights.map((insight) => (
						<div key={insight.label} className={`ai-brief__chip ai-brief__chip--${insight.tone}`} role="listitem">
							<span className="ai-brief__chip-text">{insight.label}</span>
							<img
								className="ai-brief__chip-icon"
								src={insight.tone === 'down' ? DownIcon : UpIcon}
								alt=""
								aria-hidden="true"
							/>
						</div>
					))}
				</div>

				<p className="ai-brief__footnote">
					<span className="ai-brief__footnote-mark" aria-hidden="true">
						ⓘ
					</span>
					사후 결과는 작성자 성과에 반영됩니다.
				</p>
				{briefingError ? <p className="ai-brief__error">브리핑 조회 실패: {briefingError}</p> : null}
			</div>
		</section>
	);
}

export default AIBriefSection;
