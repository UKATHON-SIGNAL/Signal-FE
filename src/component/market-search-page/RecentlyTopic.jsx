import './RecentlyTopic.css';

const RECENTLY_TOPIC_ITEMS = [
	{ id: 'us-rate-outlook', rank: 1, topic: '미국 금리 전망', count: '128건' },
	{ id: 'ai-agent', rank: 2, topic: 'AI 에이전트', count: '112건' },
	{ id: 'semiconductor-equipment', rank: 3, topic: '반도체 장비', count: '98건' },
	{ id: 'usd-krw-rate', rank: 4, topic: '원/달러 환율', count: '86건' },
	{ id: 'ev-battery', rank: 5, topic: '전기차 배터리', count: '74건' },
];

function RecentlyTopic({ className = '', items = RECENTLY_TOPIC_ITEMS }) {
	return (
		<section className={`recently-topic ${className}`.trim()} aria-label="오늘 많이 열람한 주제">
			<h3 className="recently-topic__title">오늘 많이 열람한 주제</h3>

			<ul className="recently-topic__list">
				{items.map((item) => (
					<li key={item.id} className="recently-topic__item">
						<span className="recently-topic__rank">{item.rank}</span>
						<span className="recently-topic__topic">{item.topic}</span>
						<span className="recently-topic__count">{item.count}</span>
					</li>
				))}
			</ul>
		</section>
	);
}

export default RecentlyTopic;
