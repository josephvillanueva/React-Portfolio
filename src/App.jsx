import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/site/SiteHeader";
import SiteFooter from "./components/site/SiteFooter";
import Glow from "./components/site/Glow";
import Eggs from "./components/eggs/Eggs";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Product from "./pages/Product";
import Thinking from "./pages/Thinking";
import About from "./pages/About";
import ContactPage from "./pages/Contact";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Glow />
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/nwg" element={<Navigate to="/products/twg" replace />} />
          <Route path="/products/:slug" element={<Product />} />
          <Route path="/thinking" element={<Thinking />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
      <Eggs />
    </BrowserRouter>
  );
}
