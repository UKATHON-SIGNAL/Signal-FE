import './PriceCard.css';
import bookmarkIcon from '../../assets/icon/info-card/BookmarkIcon.svg';

function PriceCard({
	className = '',
	priceLabel = '고정 판매가',
	priceValue = '₩24,000',
	purchaseButtonText = '전체 리서치 구매하기',
	saveButtonText = '카드 저장하기',
	noteText = '고정가 구매 후 재판매는 불가하며, 결과는 작성자 평가에 반영됩니다.',
	isPurchasing = false,
	onPurchase,
	onSave,
}) {
	return (
		<section className={`price-card ${className}`.trim()} aria-label="리서치 가격 카드">
			<p className="price-card__label">{priceLabel}</p>
			<strong className="price-card__value">{priceValue}</strong>

			<button
				type="button"
				className="price-card__button price-card__button--primary"
				onClick={onPurchase}
				disabled={isPurchasing}
			>
				{purchaseButtonText}
			</button>

			<button type="button" className="price-card__button price-card__button--secondary" onClick={onSave}>
				<img src={bookmarkIcon} alt="" aria-hidden="true" className="price-card__save-icon" />
				<span>{saveButtonText}</span>
			</button>

			<p className="price-card__note">{noteText}</p>
		</section>
	);
}

export default PriceCard;
