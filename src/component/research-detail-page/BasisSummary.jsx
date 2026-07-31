import './BasisSummary.css';

const DEFAULT_SUMMARY =
	'연준의 최근 점도표 변화와 위원별 발언을 종합하면 향후 두 차례 회의에서 점진적 인하 가능성이 높아지고 있습니다. 과거 유사한 금리 전환 국면에서 장기 국채와 성장주는 평균적으로 시장 대비 초과 수익을 기록했으며, 특히 정책 전환 초기 3~6개월 구간에서 이러한 경향이 뚜렷하게 나타났습니다. 이번 사이클에서도 유사한 패턴이 재현될 가능성을 다각도로 검토했습니다. 다만 인플레이션이 재차 반등할 경우 인하 속도가 늦춰질 수 있어, 포지션은 단계적으로 확대하는 전략이 유효합니다.';

function BasisSummary({
	className = '',
	title = '근거 요약',
	summary = DEFAULT_SUMMARY,
}) {
	return (
		<section className={`basis-summary ${className}`.trim()} aria-label="근거 요약 섹션">
			<h2 className="basis-summary__title">{title}</h2>
			<p className="basis-summary__text">{summary}</p>
		</section>
	);
}

export default BasisSummary;
