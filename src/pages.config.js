import About from './pages/About';
import Admin from './pages/Admin';
import ArticleDetail from './pages/ArticleDetail';
import Blog from './pages/Blog';
import CaseStudies from './pages/CaseStudies';
import DemoVideos from './pages/DemoVideos';
import FAQ from './pages/FAQ';
import Home from './pages/Home';
import HybridEvents from './pages/HybridEvents';
import OfflineEvents from './pages/OfflineEvents';
import OnlineEvents from './pages/OnlineEvents';
import Pricing from './pages/Pricing';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import __Layout from './Layout.jsx';


export const PAGES = {
    "About": About,
    "Admin": Admin,
    "ArticleDetail": ArticleDetail,
    "Blog": Blog,
    "CaseStudies": CaseStudies,
    "DemoVideos": DemoVideos,
    "FAQ": FAQ,
    "Home": Home,
    "HybridEvents": HybridEvents,
    "OfflineEvents": OfflineEvents,
    "OnlineEvents": OnlineEvents,
    "Pricing": Pricing,
    "PrivacyPolicy": PrivacyPolicy,
    "TermsAndConditions": TermsAndConditions,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};