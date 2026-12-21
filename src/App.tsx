import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navbar } from './components/common/Navbar.tsx';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { StyleBrand } from './components/sections/StyleBrand';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/common/Footer.tsx';
import FloatingCardsCarousel from './components/common/FloatingCardsCarousel/FloatingCardsCarousel.tsx';
import { sampleCards } from './components/common/FloatingCardsCarousel/data/sampleCards.tsx';
import { RestaurantsServices } from './pages/services/RestaurantsServices.tsx';
import { OnlineStoresServices } from './pages/services/OnlineStoresServices.tsx';
import { MedicalCentersServices } from './pages/services/MedicalCentersServices.tsx';
import { WebBrandDesignServices } from './pages/services/WebBrandDesignServices.tsx';
import { PersonalBrandServices } from './pages/services/PersonalBrandServices.tsx';
import { WeddingServices } from './pages/services/WeddingServices.tsx';
import { LandingPagesServices } from './pages/services/LandingPagesServices.tsx';

// Al cambiar de ruta: ir a la sección del enlace (#contact, etc.) o al inicio de la página
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView();
      }, 0);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <ThemeProvider>
      <ScrollManager />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            {/* Página principal */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <FloatingCardsCarousel cards={sampleCards} />
                  <Projects />
                  <StyleBrand />
                  <Contact />
                </>
              }
            />
            {/* Página principal de servicios */}
            <Route path="/services" element={<div className="pt-16"><FloatingCardsCarousel cards={sampleCards} /></div>} />
            {/* Páginas detalladas de servicios */}
            <Route path="/services/restaurants" element={<RestaurantsServices />} />
            <Route path="/services/stores" element={<OnlineStoresServices />} />
            <Route path="/services/medical" element={<MedicalCentersServices />} />
            <Route path="/services/personal-brand" element={<PersonalBrandServices />} />
            <Route path="/services/web-brand" element={<WebBrandDesignServices />} />
            <Route path="/services/wedding" element={<WeddingServices />} />
            <Route path="/services/landing" element={<LandingPagesServices />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
