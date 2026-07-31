import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './component/element/Header'
import Aside from './component/element/Aside'
import HomeMain from './component/home-page/HomeMain'
import MarketSearchMain from './component/market-search-page/MarketSearchMain'
import ResearchDetailPage from './component/research-detail-page/ResearchDetailPage'
import MyPurchaseMain from './component/my-purchase-page/MyPurchaseMain'
import InfoPostMain from './component/info-post-page/InfoPostMain'
import MyMain from './component/my-page/MyMain'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomeMain />} />
        <Route path="/market-search-page" element={<MarketSearchMain />} />
        <Route path="/research-detail-page/:cardId?" element={<ResearchDetailPage />} />
        <Route path="/my-purchase-page" element={<MyPurchaseMain />} />
        <Route path="/info-post-page" element={<InfoPostMain />} />
        <Route path="/my-page" element={<MyMain />} />
      </Routes>
    </>
  )
}

export default App
