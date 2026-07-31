import './CoreClaim.css';

const DEFAULT_CLAIM =
	'연준의 통화정책 전환 국면에서 장기 국채와 성장주 중심의 자산 배분이 향후 2개 분기간 상대적으로 유리할 것이다.';

function CoreClaim({
	className = '',
	title = '핵심 주장',
	claim = DEFAULT_CLAIM,
}) {
	return (
		<section className={`core-claim ${className}`.trim()} aria-label="핵심 주장 섹션">
			<p className="core-claim__label">{title}</p>
			<p className="core-claim__text">{claim}</p>
		</section>
	);
}

export default CoreClaim;
