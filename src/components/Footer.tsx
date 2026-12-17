import { ChevronRight } from 'lucide-react';
import { delay } from '../utils/animation';
import SocialLinks from './SocialLinks';
const Footer = () => {
    return (
        <footer className="bg-surface border-t border-outline-variant/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 px-6 md:px-8 py-14 md:py-20 max-w-7xl mx-auto">

                {/* Columna 1: Branding y Descripción */}
                <div className="flex flex-col gap-6" data-reveal>
                    <div className="flex items-center gap-2 text-primary">
                        <img alt="" width={30} height={32} className="h-8 w-auto" src="/logo-nav.webp" loading="lazy" />
                        <span className="font-headline font-extrabold text-primary text-lg tracking-tight">
                            The Rook <span className="font-semibold text-secondary">English</span></span>
                    </div>
                    <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                        Liderando la formación lingüística de élite con un enfoque en el rigor académico y la excelencia profesional.
                    </p>
                    <SocialLinks />
                    <p className="text-xs text-on-surface-variant">
                        © 2026 The Rook English. Todos los derechos reservados.
                    </p>
                </div>

                {/* Columna 2: Enlaces Rápidos (Recursos) */}
                <div className="flex flex-col gap-8" data-reveal style={delay(120)}>
                    <h2 className="text-eyebrow text-primary">
                        Recursos Académicos
                    </h2>
                    <ul className="flex flex-col gap-4">
                        {['Portal de alumnos', 'Investigación', 'Contacto', 'Privacidad'].map((link) => (
                            <li key={link}>
                                <a
                                    href={`#${link.toLowerCase()}`}
                                    className="inline-block text-on-surface-variant hover:text-secondary hover:translate-x-1 transition-all duration-300 text-sm font-medium"
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Columna 3: Newsletter */}
                <div className="flex flex-col gap-8" data-reveal style={delay(240)}>
                    <h2 className="text-eyebrow text-primary">
                        Boletín Académico
                    </h2>
                    <p className="text-on-surface-variant font-body text-sm">
                        Suscribite para recibir artículos y novedades de nuestros cursos.
                    </p>
                    <div className="flex group">
                        <label htmlFor="footer-newsletter" className="sr-only">Tu email</label>
                        <input
                            id="footer-newsletter"
                            className="w-full bg-surface-container-highest border-none focus:ring-1 focus:ring-primary p-4 font-body text-sm placeholder:text-on-surface/40"
                            placeholder="Tu email"
                            type="email"
                        />
                        <button aria-label="Suscribirme" className="bg-primary text-on-primary px-6 hover:bg-primary-container transition-colors flex items-center justify-center">
                            <ChevronRight aria-hidden="true" className="h-5 w-5" />
                        </button>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;