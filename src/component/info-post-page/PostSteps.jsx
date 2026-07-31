import './PostSteps.css';

const STEP_ITEMS = [
	{ id: 1, label: '정보 작성' },
	{ id: 2, label: 'AI 검토' },
	{ id: 3, label: '가격 설정' },
	{ id: 4, label: '최종확인', vertical: true },
];

function PostSteps({ currentStep = 1 }) {
	return (
		<section className="post-steps" aria-label="정보 카드 발행 진행 단계" data-node-id="74:858">
			<div className="post-steps-track" role="list">
				{STEP_ITEMS.map((step, index) => {
					const isActive = step.id === currentStep;
					const showConnector = index < STEP_ITEMS.length - 1;

					return (
						<div className="post-steps-segment" key={step.id}>
							<div
								className={`post-steps-step ${isActive ? 'is-active' : ''} ${step.vertical ? 'is-vertical' : ''}`}
								role="listitem"
							>
								<span className="post-steps-pill" aria-hidden="true">
									{step.id}
								</span>
								<span className="post-steps-label">{step.label}</span>
							</div>
							{showConnector ? <span className="post-steps-connector" aria-hidden="true" /> : null}
						</div>
					);
				})}
			</div>
		</section>
	);
}

export default PostSteps;
