import "./App.css";
import Navbar from "./components/common/Navbar";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/common/Footer";
import AuthModal from "./components/common/AuthModal";
import useAuthStore from "./stores/authStore";
import Sidebar from "./components/common/Sidebar";
import SidePanelButtons from "./components/common/SidePanelButtons";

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
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
