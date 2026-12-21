import { Routes, Route, Navigate } from 'react-router-dom';
import { IndustryPage } from './pages/IndustryPage';
import { Loader } from './components/motion/Loader';
import { Cursor } from './components/motion/Cursor';
import { PageTransition } from './components/motion/PageTransition';
import { Marquee } from './components/motion/Marquee';
import { Problems } from './components/sections/Problems';
import { Areas } from './components/sections/Areas';
import { Industries } from './components/sections/Industries';
import { Packages } from './components/sections/Packages';
import { Demos } from './components/sections/Demos';
import { Process } from './components/sections/Process';
import { Faq } from './components/sections/Faq';
import { marqueeItems } from './data/digital';
import { Navbar } from './components/common/Navbar.tsx';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { StyleBrand } from './components/sections/StyleBrand';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/common/Footer.tsx';
import { WeddingServices } from './pages/services/WeddingServices.tsx';

function App() {
  return (
    <>
      <Loader />
      <Cursor />
      <PageTransition />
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
                  <Marquee items={marqueeItems} className="border-y border-line py-8" />
                  <Problems />
                  <Areas />
                  <Industries />
                  <Packages />
                  <Demos />
                  <Process />
                  <Projects />
                  <About />
                  <StyleBrand />
                  <Faq />
                  <Contact />
                </>
              }
            />
            {/* Página principal de servicios */}
            <Route
              path="/services"
              element={
                <div className="pt-24">
                  <Areas />
                  <Industries />
                  <Packages />
                  <Contact />
                </div>
              }
            />
            {/* Ejemplos por tipo de negocio */}
            <Route path="/negocios/:id" element={<IndustryPage />} />
            {/* Eventos (público distinto, con su propia página) */}
            <Route path="/services/wedding" element={<WeddingServices />} />
            {/* Direcciones anteriores: redirigen a las nuevas */}
            <Route path="/services/restaurants" element={<Navigate to="/negocios/restaurantes" replace />} />
            <Route path="/services/stores" element={<Navigate to="/negocios/tiendas" replace />} />
            <Route path="/services/medical" element={<Navigate to="/negocios/salud" replace />} />
            <Route path="/services/personal-brand" element={<Navigate to="/negocios/profesionales" replace />} />
            <Route path="/services/web-brand" element={<Navigate to="/#services" replace />} />
            <Route path="/services/landing" element={<Navigate to="/#packages" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
