import './InterestTopic.css';

const interestTopics = [
	{ label: '거시경제', tone: 'macro' },
	{ label: '테크·AI', tone: 'tech' },
	{ label: '전기차', tone: 'ev' },
	{ label: '반도체', tone: 'chip' },
	{ label: '에너지', tone: 'energy' },
];

function InterestTopic() {
	return (
		<section className="interest-topic-card" aria-label="관심 주제">
			<div className="interest-topic-head">
				<h2 className="interest-topic-title">관심 주제</h2>
				<button type="button" className="interest-topic-edit-button">
					편집
				</button>
			</div>

			<ul className="interest-topic-list" aria-label="관심 주제 목록">
				{interestTopics.map((topic) => (
					<li key={topic.label}>
						<span className={`interest-topic-chip interest-topic-chip-${topic.tone}`}>{topic.label}</span>
					</li>
				))}
				<li>
					<button type="button" className="interest-topic-chip interest-topic-chip-add">
						+ 관심 주제 추가
					</button>
				</li>
			</ul>
		</section>
	);
}

export default InterestTopic;
