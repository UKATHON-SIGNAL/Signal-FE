import './WarningCard.css';
import WarningInfoIcon from '../../assets/icon/info-post-page/WarningInfoIcon.svg';

function WarningCard({ className = '' }) {
	return (
		<section className={`warning-card ${className}`.trim()} aria-label="구매 리서치 안내">
			<img className="warning-card__icon" src={WarningInfoIcon} alt="안내" />
			<p className="warning-card__message">
				구매한 리서치는 재판매할 수 없으며, 구매자 보상은 예측 결과와 무관합니다.
			</p>
		</section>
	);
}

export default WarningCard;
