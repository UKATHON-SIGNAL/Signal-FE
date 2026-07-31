import './MyAchive.css';
import myAchieveIcon from '../../assets/icon/my-page/MyAchieveIcon.svg';

const ACHIEVE_STATS = [
	{ value: '86.4%', label: '적중률' },
	{ value: '91점', label: '평균 신뢰도' },
	{ value: '47건', label: '누적 반영 건수' },
	{ value: '상승세', label: '최근 성과 상태' },
];

function MyAchive() {
	return (
		<section className="my-achive" aria-label="작성자 성과">
			<header className="my-achive__header">
				<img className="my-achive__icon" src={myAchieveIcon} alt="" aria-hidden="true" />
				<h2 className="my-achive__title">작성자 성과</h2>
			</header>

			<div className="my-achive__grid" role="list" aria-label="작성자 성과 지표">
				{ACHIEVE_STATS.map((item) => (
					<article className="my-achive__card" role="listitem" key={item.label}>
						<strong className="my-achive__value">{item.value}</strong>
						<p className="my-achive__label">{item.label}</p>
					</article>
				))}
			</div>
		</section>
	);
}

export default MyAchive;
