import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import RouteEffects from './components/RouteEffects';

// El inicio se carga con el resto del sitio (es la página de entrada más común).
// Las demás páginas se descargan recién cuando alguien las visita.
const Courses = lazy(() => import('./pages/Courses/Courses'));
// Blog desactivado por ahora: descomentar junto con su ruta y el link del menú (Navbar).
// const Blog = lazy(() => import('./pages/Blog/Blog'));
const Contact = lazy(() => import('./pages/Contact/Contact'));

/** Lo que se ve durante el instante en que se descarga una página. */
const PageFallback = () => <div className="min-h-screen" aria-busy="true" />;

function App() {
  return (
    <Router>
      <div className="bg-surface text-on-surface font-body">
        <Navbar />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cursos" element={<Courses />} />
            {/* <Route path="/blog" element={<Blog />} /> */}
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </Suspense>
        <Footer />
        <WhatsAppButton />
        <RouteEffects />
      </div>
    </Router>
  );
}

export default App;
