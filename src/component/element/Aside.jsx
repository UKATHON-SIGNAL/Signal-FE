import './Aside.css';
import HomeIcon from '../../assets/icon/aside/HomeIcon.svg'
import InfoPostIcon from '../../assets/icon/aside/InfoPostIcon.svg'
import MarketSearchIcon from '../../assets/icon/aside/MarketSearchIcon.svg'
import MyPurchaseIcon from '../../assets/icon/aside/MyPurchaseIcon.svg'
import MyPageIcon from '../../assets/icon/aside/MyPageIcon.svg'
import SafetyIcon from '../../assets/icon/SafetyIcon.svg'
import { useNavigate } from 'react-router-dom';

function Aside() {
    const navigate = useNavigate();

    return (
        <div className="aside">
            <div className="aside-menu" onClick={() => navigate('/')}>
                <img src={HomeIcon} alt="HomeIcon" />
                <div className="aside-text">홈</div>
            </div>
            <div className="aside-menu" onClick={() => navigate('/market-search-page')}>
                <img src={MarketSearchIcon} alt="MarketSearchIcon" />
                <div className="aside-text">시장</div>
            </div>
            <div className="aside-menu" onClick={() => navigate('/my-purchase-page')}>
                <img src={MyPurchaseIcon} alt="MyPurchaseIcon" />
                <div className="aside-text">내 구매</div>
            </div>
            <div className="aside-menu" onClick={() => navigate('/info-post-page')}>
                <img src={InfoPostIcon} alt="InfoPostIcon" />
                <div className="aside-text">정보 발행</div>
            </div>
            <div className="aside-menu" onClick={() => navigate('/my-page')}>
                <img src={MyPageIcon} alt="MyPageIcon" />
                <div className="aside-text">마이 페이지</div>
            </div>
        </div>
    )
}
export default Aside;