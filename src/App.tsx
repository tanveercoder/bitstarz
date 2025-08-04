import "./App.css";
import Navbar from "./components/common/Navbar";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/common/Footer";
import AuthModal from "./components/common/AuthModal";
import useAuthStore from "./stores/authStore";
import Sidebar from "./components/common/Sidebar";
import SidePanelButtons from "./components/common/SidePanelButtons";
import { lazy } from "react";
const VipPage = lazy(() => import("../src/pages/Vip"));
const AboutUsPage = lazy(() => import("../src/pages/AboutUs"));
const TermsAndConditionPage = lazy(
  () => import("../src/pages/TermsAndConditions")
);
const PaymentMethodPage = lazy(() => import("./pages/PaymentMethodPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicy"));
const BonusTermsAndConditionPage = lazy(
  () => import("./pages/BonusTermsAndCondition")
);
const FaqPage = lazy(() => import("./pages/Faq"));
const AboutBitcoinPage = lazy(() => import("./pages/AboutBitcoin"));
const BTCToEURExchangerPage = lazy(() => import("./pages/BTCToEURExchanger"));
const ProvabilityExplainedPage = lazy(
  () => import("./pages/ProvabilityExplained")
);

const PlaySafePage = lazy(() => import("./pages/PlaySafe"));

function App() {
  const isAuthModalOpen = useAuthStore((state) => state.isOpen);
  return (
    <>
      <BrowserRouter>
        <Navbar />
        {isAuthModalOpen && <AuthModal />}
        <Sidebar />
        <SidePanelButtons />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vip-starz-club" element={<VipPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/terms" element={<TermsAndConditionPage />} />
          <Route path="/payments" element={<PaymentMethodPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route
            path="/bonus-terms-and-conditions"
            element={<BonusTermsAndConditionPage />}
          />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/about-bitcoin" element={<AboutBitcoinPage />} />
          <Route
            path="/btc-to-eur-exchanger"
            element={<BTCToEURExchangerPage />}
          />
          <Route
            path="/provability-explained"
            element={<ProvabilityExplainedPage />}
          />
          <Route path="/play-safe" element={<PlaySafePage />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
