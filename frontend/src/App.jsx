import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Layouts & UI
import Layout from "./components/layout/Layout";
import Navbar from "./components/layout/Navbar";
import AtomLoader from "./components/ui/AtomLoader";

// Pages
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import PricingPage from "./pages/PricingPage";
import AboutPage from "./pages/AboutPage";

// ScrollToTop Utility: Ensures page starts at top when navigating
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial asset loading for the "App" feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200); // 2.2 seconds of the Atom animation
    return () => clearTimeout(timer);
  }, []);

  // 1. Show the Atom Loader first
  if (loading) {
    return <AtomLoader />;
  }

  // 2. Render the App
  return (
    <Router>
      <ScrollToTop />

      {/* The Layout wraps the Routes so the background blobs persist smoothly across pages */}
      <Layout>
        <Navbar />

        {/* Main Content Area with a subtle fade-in animation */}
        <main className="fade-in-entry">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/pricing" element={<PricingPage />} />

            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
      </Layout>
    </Router>
  );
}

export default App;
