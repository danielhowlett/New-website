import { useLayoutEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Link, Routes, Route, Outlet, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SiteBackground from "./components/SiteBackground";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import ContactSuccess from "./pages/ContactSuccess";
import Portfolio from "./pages/Portfolio";
import Features from "./pages/Features";
import FAQ from "./pages/FAQ";
import Compare from "./pages/Compare";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-dvh relative flex flex-col">
      <SiteBackground />
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to main content</a>
      <Header />
      <main id="content" tabIndex={-1} className="container mx-auto px-4 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="features" element={<Features />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="compare" element={<Compare />} />
          <Route path="contact" element={<Contact />} />
          <Route path="contact/success" element={<ContactSuccess />} />
          <Route path="terms" element={<Terms />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={
            <section className="py-32 text-center">
              <h1 className="mb-4 text-4xl font-bold text-white">Page not found</h1>
              <Link to="/" className="text-purple-300 underline">Back to home</Link>
            </section>
          } />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
