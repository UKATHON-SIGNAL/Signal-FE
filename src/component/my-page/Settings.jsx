import { useState } from 'react';
import './Settings.css';

const SETTING_ITEMS = [
	{ key: 'email', label: '이메일 알림', initial: true },
	{ key: 'push', label: '푸시 알림', initial: true },
	{ key: 'marketing', label: '마케팅 정보 수신', initial: false },
	{ key: 'twoFactor', label: '2단계 인증', initial: false },
];

function Settings() {
	const [settings, setSettings] = useState(() =>
		SETTING_ITEMS.reduce((acc, item) => ({ ...acc, [item.key]: item.initial }), {})
	);

	const handleToggle = (key) => {
		setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
	};

	return (
		<section className="settings-card" aria-label="계정 및 알림 설정">
			<h2 className="settings-title">계정 및 알림 설정</h2>

			<ul className="settings-list" aria-label="설정 항목 목록">
				{SETTING_ITEMS.map((item) => {
					const isOn = settings[item.key];

					return (
						<li className="settings-item" key={item.key}>
							<span className="settings-label">{item.label}</span>
							<button
								type="button"
								className={`settings-toggle${isOn ? ' is-on' : ''}`}
								onClick={() => handleToggle(item.key)}
								role="switch"
								aria-checked={isOn}
								aria-label={`${item.label} ${isOn ? '켜짐' : '꺼짐'}`}
							>
								<span className="settings-toggle-thumb" aria-hidden="true" />
							</button>
						</li>
					);
				})}
			</ul>
		</section>
	);
}

export default Settings;
