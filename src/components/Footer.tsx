import { Link } from 'react-router-dom';
import { delay } from '../utils/animation';
import SocialLinks from './SocialLinks';
const footerLinks = [
    { label: 'Contacto', to: '/contacto#formulario' },
    // TODO: crear la página de política de privacidad; mientras tanto el link no lleva a ningún lado.
    { label: 'Privacidad', to: '#privacidad' },
];

const Footer = () => {
    return (
        <footer className="bg-surface border-t border-outline-variant/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 px-6 md:px-8 py-14 md:py-20 max-w-7xl mx-auto">

                {/* Columna 1: Branding y Descripción */}
                <div className="flex flex-col gap-6 md:col-span-2" data-reveal>
                    <div className="flex items-center gap-2 text-primary">
                        <img alt="" width={30} height={32} className="h-8 w-auto" src="/logo-nav.webp" loading="lazy" />
                        <span className="font-headline font-extrabold text-primary text-lg tracking-tight">
                            The Rook <span className="font-semibold text-secondary">English</span></span>
                    </div>
                    <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                        Una propuesta que combina estrategia, práctica y una forma diferente de aprender inglés.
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
                        {footerLinks.map(({ label, to }) => (
                            <li key={label}>
                                <Link
                                    to={to}
                                    className="inline-block text-sm font-medium text-on-surface-variant transition-all duration-300 hover:translate-x-1 hover:text-secondary"
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </footer>
    );
};

export default Footer;