import './Help.css';
import askIcon from '../../assets/icon/my-page/help/AskIcon.svg';
import guideIcon from '../../assets/icon/my-page/help/GuideIcon.svg';
import questionIcon from '../../assets/icon/my-page/help/QuestionIcon.svg';
import nextIndicator from '../../assets/icon/NextIndicator.svg';

const HELP_ITEMS = [
	{ key: 'contact', label: '1:1 문의하기', icon: askIcon },
	{ key: 'guide', label: '사용 가이드 보기', icon: guideIcon },
	{ key: 'faq', label: '자주 묻는 질문', icon: questionIcon },
];

function Help() {
	return (
		<section className="help-card" aria-label="도움말">
			<h2 className="help-card__title">도움이 필요하신가요?</h2>

			<ul className="help-card__list" aria-label="도움말 메뉴">
				{HELP_ITEMS.map((item) => (
					<li className="help-card__item" key={item.key}>
						<button type="button" className="help-card__button" aria-label={item.label}>
							<span className="help-card__left">
								<img className="help-card__icon" src={item.icon} alt="" aria-hidden="true" />
								<span className="help-card__label">{item.label}</span>
							</span>

							<img className="help-card__indicator" src={nextIndicator} alt="" aria-hidden="true" />
						</button>
					</li>
				))}
			</ul>
		</section>
	);
}

export default Help;
