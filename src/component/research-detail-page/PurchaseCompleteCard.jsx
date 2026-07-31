import './PurchaseCompleteCard.css';

function DownloadIcon() {
	return (
		<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="purchase-complete-card__icon">
			<path
				d="M8 2.5V8.2M8 8.2L5.6 5.8M8 8.2L10.4 5.8M3 10.2V12.2C3 12.6 3.4 13 3.8 13H12.2C12.6 13 13 12.6 13 12.2V10.2"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function SaveIcon() {
	return (
		<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="purchase-complete-card__icon">
			<path
				d="M4.2 2.8H11.8C12.2 2.8 12.5 3.1 12.5 3.5V13L8 10.4L3.5 13V3.5C3.5 3.1 3.8 2.8 4.2 2.8Z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.4"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function PurchaseCompleteCard({
	className = '',
	title = '구매 완료',
	purchaseMeta = '₩24,000 · 2026.07.17 구매',
	downloadButtonText = '리포트 PDF 다운로드',
	saveButtonText = '카드 저장하기',
	noteText = '결과는 2026.09.18 이후 자동으로 반영되며, 작성자 평가에 활용됩니다.',
	onDownload,
	onSave,
}) {
	return (
		<section className={`purchase-complete-card ${className}`.trim()} aria-label="구매 완료 카드">
			<h3 className="purchase-complete-card__title">{title}</h3>
			<p className="purchase-complete-card__meta">{purchaseMeta}</p>

			<button
				type="button"
				className="purchase-complete-card__button purchase-complete-card__button--primary"
				onClick={onDownload}
			>
				<DownloadIcon />
				<span>{downloadButtonText}</span>
			</button>

			<button
				type="button"
				className="purchase-complete-card__button purchase-complete-card__button--secondary"
				onClick={onSave}
			>
				<SaveIcon />
				<span>{saveButtonText}</span>
			</button>

			<p className="purchase-complete-card__note">{noteText}</p>
		</section>
	);
}

export default PurchaseCompleteCard;
