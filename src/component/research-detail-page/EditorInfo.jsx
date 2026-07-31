import './EditorInfo.css';

const DEFAULT_STATS = [
	{ id: 'hit-rate', value: '89.2%', label: '적중률' },
	{ id: 'published-cards', value: '62건', label: '발행 카드' },
];

function EditorInfo({
	className = '',
	title = '작성자 정보',
	provider = 'Macro Lab',
	role = '거시경제 전문 애널리스트',
	initial = 'M',
	stats = DEFAULT_STATS,
}) {
	return (
		<section className={`editor-info ${className}`.trim()} aria-label={title}>
			<h2 className="editor-info__title">{title}</h2>

			<div className="editor-info__author-row">
				<span className="editor-info__avatar" aria-hidden="true">
					{initial}
				</span>

				<div className="editor-info__author-text">
					<strong className="editor-info__name">{provider}</strong>
					<p className="editor-info__role">{role}</p>
				</div>
			</div>

			<ul className="editor-info__stats" aria-label="작성자 성과 지표">
				{stats.map((item) => (
					<li key={item.id} className="editor-info__stat-item">
						<strong className="editor-info__stat-value">{item.value}</strong>
						<span className="editor-info__stat-label">{item.label}</span>
					</li>
				))}
			</ul>
		</section>
	);
}

export default EditorInfo;
