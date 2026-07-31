import './QuickTask.css';
import InfoPost2Icon from '../../assets/icon/quick-task/InfoPost2Icon.svg';
import AIReportIcon from '../../assets/icon/quick-task/AIReportIcon.svg';
import NavigationIcon from '../../assets/icon/quick-task/NavigationIcon.svg';

const QUICK_TASK_PRESETS = {
	infoCardIssue: {
		title: '정보 카드 발행',
		description: 'AI 검증을 거쳐 인사이트를 공유하세요',
		icon: InfoPost2Icon,
		iconBackground: '#e7edff',
	},
	aiReportView: {
		title: 'AI 리포트 보기',
		description: '시장·산업·트렌드 리포트를 확인하세요',
		icon: AIReportIcon,
		iconBackground: '#eef0f5',
	},
	marketExplore: {
		title: '시장 둘러보기',
		description: '다양한 인사이트 카드를 탐색하세요',
		icon: NavigationIcon,
		iconBackground: '#e9f9ee',
	},
};

const QUICK_TASK_ORDER = ['infoCardIssue', 'aiReportView', 'marketExplore'];

function QuickTask({
	variant = 'infoCardIssue',
	title,
	description,
	icon,
	iconBackground,
	arrowIcon,
	className = '',
	onClick,
}) {
	const preset = QUICK_TASK_PRESETS[variant] || QUICK_TASK_PRESETS.infoCardIssue;

	const resolvedTitle = title ?? preset.title;
	const resolvedDescription = description ?? preset.description;
	const resolvedIcon = icon ?? preset.icon;
	const resolvedIconBackground = iconBackground ?? preset.iconBackground;

	return (
		<button
			type="button"
			className={`quick-task ${className}`.trim()}
			onClick={onClick}
			style={{ '--quick-task-icon-bg': resolvedIconBackground }}
		>
			<span className="quick-task__icon-wrap" aria-hidden="true">
				<img className="quick-task__icon" src={resolvedIcon} alt="" />
			</span>

			<span className="quick-task__text-wrap">
				<strong className="quick-task__title">{resolvedTitle}</strong>
				<span className="quick-task__description">{resolvedDescription}</span>
			</span>

			{arrowIcon ? (
				<img className="quick-task__arrow" src={arrowIcon} alt="" aria-hidden="true" />
			) : (
				<span className="quick-task__arrow-glyph" aria-hidden="true">
					›
				</span>
			)}
		</button>
	);
}

export default QuickTask;
export { QUICK_TASK_PRESETS, QUICK_TASK_ORDER };
