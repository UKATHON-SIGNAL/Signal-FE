import './Header.css';
import SearchIcon from '../../assets/icon/header/SearchIcon.svg'
import ProfileImage from '../../assets/icon/header/ProfileImage.svg'
import NotificationIcon from '../../assets/icon/header/NotificationIcon.svg'
import DownIndicatorIcon from '../../assets/icon/header/DownIndicatorIcon.svg'

function Header() {
    return (
        <div className="header">
            <div className="logo">
                <img src="/Favicon.svg" alt="MainLogo" />
                <div className="logo-text">Signal</div>
            </div>
            <div className="searchbar">
                <img className="searchbar-icon" src={SearchIcon} alt="SearchIcon" />
                <input
                    className="searchbar-input"
                    type="text"
                    placeholder="관심 주제, 키워드, 작성자 검색"
                />
            </div>
            <div className="header-profile">
                <img src={NotificationIcon} alt="NotificationIcon" />
                <img src={ProfileImage} alt="ProfileImage" />
                <div className="header-profile-name">이지훈</div>
                <img src={DownIndicatorIcon} alt="DownIndicatorIcon" />
            </div>
        </div>
    )
}
export default Header;