import './SafeBusinessModel.css';
import safetyIcon from '../../assets/icon/SafetyIcon.svg';

function SafeBusinessModel() {
	return (
		<section className="safe-business-model" aria-label="안전한 비즈니스 모델 안내">
			<div className="safe-business-model__header">
				<img className="safe-business-model__icon" src={safetyIcon} alt="보호 방패 아이콘" />
				<h3 className="safe-business-model__title">안전한 비즈니스 모델</h3>
			</div>

			<p className="safe-business-model__description">
				고정가로 구매한 리서치는 재판매가 불가하며, 구매자에게 수익 보상은 제공되지 않습니다.
			</p>

			<button type="button" className="safe-business-model__link">
				자세히 보기
			</button>
		</section>
	);
}

export default SafeBusinessModel;
