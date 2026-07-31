import './MyCollectionGuide.css';
import guideIcon1Part1 from '../../assets/icon/my-purchase-guide/guide-icon-1-part-1.svg';
import guideIcon1Part2 from '../../assets/icon/my-purchase-guide/guide-icon-1-part-2.svg';
import guideIcon1Part3 from '../../assets/icon/my-purchase-guide/guide-icon-1-part-3.svg';
import guideIcon2Part1 from '../../assets/icon/my-purchase-guide/guide-icon-2-part-1.svg';
import guideIcon2Part2 from '../../assets/icon/my-purchase-guide/guide-icon-2-part-2.svg';
import guideIcon2Part3 from '../../assets/icon/my-purchase-guide/guide-icon-2-part-3.svg';
import guideIcon2Part4 from '../../assets/icon/my-purchase-guide/guide-icon-2-part-4.svg';
import guideIcon2Part5 from '../../assets/icon/my-purchase-guide/guide-icon-2-part-5.svg';
import guideIcon3Part1 from '../../assets/icon/my-purchase-guide/guide-icon-3-part-1.svg';
import guideIcon3Part2 from '../../assets/icon/my-purchase-guide/guide-icon-3-part-2.svg';
import guideIcon3Part3 from '../../assets/icon/my-purchase-guide/guide-icon-3-part-3.svg';

const GUIDE_ITEMS = [
	{
		id: 'result-reflect',
		title: '결과는 작성자 성과에 반영',
		descriptionLines: [
			'구매 리서치의 결과 및 성과 지표는 작성자',
			'평가와 신뢰도에 반영됩니다.',
		],
		iconKey: 'result',
		iconParts: [guideIcon1Part1, guideIcon1Part2, guideIcon1Part3],
	},
	{
		id: 'no-reward',
		title: '구매자 수익 보상 없음',
		descriptionLines: [
			'구매자에게 수익 보상이나 환불이 제공되지',
			'않으며, 모든 정보는 의사결정 참고용입니',
			'다.',
		],
		iconKey: 'reward',
		iconParts: [
			guideIcon2Part1,
			guideIcon2Part2,
			guideIcon2Part3,
			guideIcon2Part4,
			guideIcon2Part5,
		],
	},
	{
		id: 'responsibility',
		title: '정보 활용 책임',
		descriptionLines: ['리서치의 해석과 활용에 대한 최종 책임은', '사용자 본인에게 있습니다.'],
		iconKey: 'responsibility',
		iconParts: [guideIcon3Part1, guideIcon3Part2, guideIcon3Part3],
	},
];

function MyCollectionGuide({ className = '' }) {
	return (
		<section className={`my-collection-guide ${className}`.trim()} aria-label="내 컬렉션 가이드">
			<h3 className="my-collection-guide__title">내 컬렉션 가이드</h3>

			<ul className="my-collection-guide__list">
				{GUIDE_ITEMS.map((item) => (
					<li key={item.id} className="my-collection-guide__item">
						<div
							className={`my-collection-guide__icon my-collection-guide__icon--${item.iconKey}`}
							aria-hidden="true"
						>
							{item.iconParts.map((iconPart, index) => (
								<span
									key={`${item.id}-${index + 1}`}
									className={
										`my-collection-guide__icon-part ` +
										`my-collection-guide__icon-part--${item.iconKey}-${index + 1}`
									}
								>
									<img
										className="my-collection-guide__icon-part-image"
										src={iconPart}
										alt=""
									/>
								</span>
							))}
						</div>

						<div className="my-collection-guide__text-wrap">
							<strong className="my-collection-guide__item-title">{item.title}</strong>
							<p className="my-collection-guide__description">
								{item.descriptionLines.map((line) => (
									<span key={line} className="my-collection-guide__description-line">
										{line}
									</span>
								))}
							</p>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}

export default MyCollectionGuide;
