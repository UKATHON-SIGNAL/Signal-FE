import './UsageGuide.css';
import LockIcon from '../../assets/icon/usage-guide/LockIcon.svg';
import DistrictIcon from '../../assets/icon/usage-guide/DistrictIcon.svg';
import PresentIcon from '../../assets/icon/usage-guide/PresentIcon.svg';
import EvaluateIcon from '../../assets/icon/usage-guide/EvaluateIcon.svg';

const USAGE_GUIDE_ITEMS = [
	{
		id: 'fixed-price',
		title: '고정가 판매',
		description: '작성자가 정한 가격으로만 판매됩니다.',
		icon: LockIcon,
	},
	{
		id: 'no-resale',
		title: '재판매 불가',
		description: '구매한 리서치는 재판매할 수 없습니다.',
		icon: DistrictIcon,
	},
	{
		id: 'no-profit-reward',
		title: '구매자 수익 보상 없음',
		description: '구매자의 투자 성과에 대한 보상은 제공되지 않습니다.',
		icon: PresentIcon,
		descriptionClassName: 'usage-guide__description--loose',
	},
	{
		id: 'result-reflect',
		title: '결과는 작성자 평가에 반영',
		description: '판매, 평점, 후기 등이 작성자 평가에 반영됩니다.',
		icon: EvaluateIcon,
	},
];

function UsageGuide({ className = '', items = USAGE_GUIDE_ITEMS }) {
	return (
		<section className={`usage-guide ${className}`.trim()} aria-label="이용 가이드">
			<h3 className="usage-guide__title">이용 가이드</h3>

			<ul className="usage-guide__list">
				{items.map((item) => (
					<li key={item.id} className="usage-guide__item">
						<img
							className="usage-guide__icon"
							src={item.icon}
							alt=""
							aria-hidden="true"
						/>

						<div className="usage-guide__text-wrap">
							<strong className="usage-guide__item-title">{item.title}</strong>
							<p
								className={`usage-guide__description ${item.descriptionClassName ?? ''}`.trim()}
							>
								{item.description}
							</p>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}

export default UsageGuide;
