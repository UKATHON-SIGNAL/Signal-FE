import './TestCard.css';
import RetryIcon from '../../assets/icon/test-card/RetryIcon.svg';
import SuccessIcon from '../../assets/icon/test-card/SucessIcon.svg';
import FailIcon from '../../assets/icon/test-card/FailIcon.svg';

const DEFAULT_RULES = [
	{ id: 'source', label: '출처 1개 이상', status: 'pass', statusText: '통과' },
	{ id: 'deadline', label: '결과 기한 입력', status: 'pass', statusText: '통과' },
	{ id: 'quant', label: '정량 판정 조건', status: 'pass', statusText: '통과' },
	{ id: 'counter', label: '반증 조건', status: 'pass', statusText: '통과' },
	{ id: 'duplication', label: '중복도 검사', status: 'fail', statusText: '실패' },
];

function TestCard({
	className = '',
	title = '작성 규칙 검사',
	retryText = '다시 검사',
	rules = DEFAULT_RULES,
	alertText = '유사 카드가 86%로 감지되었습니다.',
	alertActionText = '중복도 검사 상세 보기',
	onRetry,
	onAlertAction,
}) {
	return (
		<section className={`test-card ${className}`.trim()} aria-label="작성 규칙 검사">
			<header className="test-card__header">
				<h3 className="test-card__title">{title}</h3>

				<button type="button" className="test-card__retry" onClick={onRetry}>
					<img className="test-card__retry-icon" src={RetryIcon} alt="" aria-hidden="true" />
					<span>{retryText}</span>
				</button>
			</header>

			<ul className="test-card__list" aria-label="검사 항목 결과">
				{rules.map((rule) => {
					const isPass = rule.status === 'pass';

					return (
						<li key={rule.id} className="test-card__item">
							<span className="test-card__item-label">{rule.label}</span>

							<span className={`test-card__item-status test-card__item-status--${rule.status}`}>
								<img
									className="test-card__status-icon"
									src={isPass ? SuccessIcon : FailIcon}
									alt=""
									aria-hidden="true"
								/>
								{rule.statusText}
							</span>
						</li>
					);
				})}
			</ul>

			<div className="test-card__alert" role="alert">
				<p className="test-card__alert-text">{alertText}</p>
				<button type="button" className="test-card__alert-link" onClick={onAlertAction}>
					{alertActionText} <span aria-hidden="true">&rarr;</span>
				</button>
			</div>
		</section>
	);
}

export default TestCard;
