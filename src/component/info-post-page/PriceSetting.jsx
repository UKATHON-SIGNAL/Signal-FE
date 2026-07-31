import './PriceSetting.css';
import { useEffect, useState } from 'react';
import { getApiErrorMessage } from '../../api/httpClient';
import { updateCardPrice } from '../../api/infoPostApi';

function formatKrw(value) {
	if (value === '' || value === null || value === undefined) {
		return '';
	}

	const onlyDigits = String(value).replace(/\D/g, '');
	if (!onlyDigits) {
		return '';
	}

	return Number(onlyDigits).toLocaleString('ko-KR');
}

function PriceSetting({
	className = '',
	title = '최종 고정 판매가 설정',
	description = 'AI 추천 범위 내에서 최종 판매가를 설정하세요.',
	cardId,
	price = 25000,
	minPrice = 22000,
	maxPrice = 28000,
	onPriceChange,
	onPriceSaved,
	disabled = false,
}) {
	const [localPrice, setLocalPrice] = useState(price);
	const [isSaving, setIsSaving] = useState(false);
	const [saveMessage, setSaveMessage] = useState('');
	const [lastSavedPrice, setLastSavedPrice] = useState(price);

	useEffect(() => {
		setLocalPrice(price);
	}, [price]);

	useEffect(() => {
		if (typeof price === 'number') {
			setLastSavedPrice(price);
		}
	}, [price]);

	const currentPrice = onPriceChange ? price : localPrice;
	const priceText = formatKrw(currentPrice);
	const minText = formatKrw(minPrice);
	const maxText = formatKrw(maxPrice);

	const handleChange = (event) => {
		const onlyDigits = event.target.value.replace(/\D/g, '');
		const nextPrice = onlyDigits === '' ? '' : Number(onlyDigits);
		setSaveMessage('');

		if (!onPriceChange) {
			setLocalPrice(nextPrice);
			return;
		}

		onPriceChange(nextPrice);
	};

	const submitPrice = async () => {
		if (isSaving || disabled) {
			return;
		}

		const normalizedCardId = Number(cardId);
		if (!Number.isInteger(normalizedCardId) || normalizedCardId <= 0) {
			setSaveMessage('가격 저장을 위해 먼저 카드 초안을 저장해 주세요.');
			return;
		}

		if (currentPrice === '') {
			setSaveMessage('판매가를 입력해 주세요.');
			return;
		}

		const salePrice = Number(currentPrice);
		if (!Number.isFinite(salePrice) || salePrice < 0) {
			setSaveMessage('판매가는 0원 이상이어야 합니다.');
			return;
		}

		if (salePrice === lastSavedPrice) {
			return;
		}

		setIsSaving(true);
		setSaveMessage('판매가 저장 중입니다...');

		try {
			const result = await updateCardPrice(normalizedCardId, salePrice);
			setLastSavedPrice(salePrice);
			setSaveMessage('판매가를 저장했습니다.');

			if (typeof onPriceSaved === 'function') {
				onPriceSaved(result);
			}
		} catch (error) {
			setSaveMessage(`판매가 저장 실패: ${getApiErrorMessage(error)}`);
		} finally {
			setIsSaving(false);
		}
	};

	const handleInputKeyDown = (event) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			submitPrice();
		}
	};

	return (
		<section className={`price-setting ${className}`.trim()} aria-label="최종 판매가 설정" data-node-id="74:1050">
			<h3 className="price-setting__title">{title}</h3>
			<p className="price-setting__description">{description}</p>

			<div className="price-setting__input-wrap">
				<span className="price-setting__currency" aria-hidden="true">
					₩
				</span>

				<input
					type="text"
					className="price-setting__input"
					inputMode="numeric"
					disabled={disabled || isSaving}
					value={priceText}
					onChange={handleChange}
					onBlur={submitPrice}
					onKeyDown={handleInputKeyDown}
					aria-label="최종 판매가 입력"
				/>
			</div>

			<p className="price-setting__range">설정 가능한 범위: ₩{minText} ~ ₩{maxText}</p>
			{saveMessage && (
				<p aria-live="polite" style={{ margin: '8px 0 0', fontSize: '12px', color: '#4f5d75' }}>
					{saveMessage}
				</p>
			)}
		</section>
	);
}

export default PriceSetting;
