import { Routes, Route, Outlet } from "react-router-dom";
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
  return (
    <div className="min-h-dvh relative flex flex-col">
      <SiteBackground />
      <Header />
      <main className="container mx-auto px-4 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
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
      </Route>
    </Routes>
  );
}
