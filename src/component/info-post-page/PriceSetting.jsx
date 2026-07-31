import './PriceSetting.css';
import { useEffect, useState } from 'react';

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
	price = 25000,
	minPrice = 22000,
	maxPrice = 28000,
	onPriceChange,
}) {
	const [localPrice, setLocalPrice] = useState(price);

	useEffect(() => {
		setLocalPrice(price);
	}, [price]);

	const currentPrice = onPriceChange ? price : localPrice;
	const priceText = formatKrw(currentPrice);
	const minText = formatKrw(minPrice);
	const maxText = formatKrw(maxPrice);

	const handleChange = (event) => {
		const onlyDigits = event.target.value.replace(/\D/g, '');
		const nextPrice = onlyDigits === '' ? '' : Number(onlyDigits);

		if (!onPriceChange) {
			setLocalPrice(nextPrice);
			return;
		}

		onPriceChange(nextPrice);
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
					value={priceText}
					onChange={handleChange}
					aria-label="최종 판매가 입력"
				/>
			</div>

			<p className="price-setting__range">설정 가능한 범위: ₩{minText} ~ ₩{maxText}</p>
		</section>
	);
}

export default PriceSetting;
