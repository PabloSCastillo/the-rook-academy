import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AnnouncementBar from '../AnnouncementBar';

const links = [
    { name: 'Inicio', path: '/' },
    { name: 'Cursos', path: '/cursos' },
    // Blog desactivado por ahora: descomentar cuando haya artículos para publicar.
    // { name: 'Blog', path: '/blog' },
    { name: 'Contacto', path: '/contacto' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { pathname } = useLocation();

    // Cerrar el menú móvil al cambiar de página.
    const [lastPath, setLastPath] = useState(pathname);
    if (pathname !== lastPath) {
        setLastPath(pathname);
        setIsOpen(false);
    }

    // Sombra al hacer scroll, para separar el menú del contenido.
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Cerrar con Escape.
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen]);

    return (
        <header
            className={`fixed top-0 z-50 w-full bg-surface transition-shadow duration-300 ${isScrolled || isOpen ? 'shadow-[0_1px_0_0_var(--color-outline-variant)]' : ''}`}
        >
            {/* Barra de promociones: se esconde al bajar para dejar más lugar al contenido */}
            <div
                inert={isScrolled}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isScrolled ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'}`}
            >
                <div className="overflow-hidden">
                    <AnnouncementBar />
                </div>
            </div>

            <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
                <Link to="/" className="flex items-center gap-2" aria-label="The Rook English, ir al inicio">
                    <img src="/logo-nav.webp" alt="" width={38} height={40} className="h-9 w-auto md:h-10" />
                    <span className="font-headline text-lg font-extrabold leading-none tracking-tight text-primary md:text-xl">
                        The Rook <span className="font-semibold text-secondary">English</span>
                    </span>
                </Link>

                {/* Links de escritorio */}
                <ul className="hidden items-center gap-1 md:flex">
                    {links.map((link) => (
                        <li key={link.path}>
                            <NavLink
                                to={link.path}
                                end={link.path === '/'}
                                className={({ isActive }) =>
                                    `relative px-4 py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:bg-secondary after:transition-transform ${isActive
                                        ? 'text-primary after:scale-x-100'
                                        : 'text-on-surface-variant after:scale-x-0 hover:text-primary'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <Link
                        to="/contacto"
                        className="hidden bg-secondary px-5 py-3 text-sm font-bold text-on-secondary transition-colors hover:bg-brand-orange-700 sm:inline-flex"
                    >
                        Reservá tu clase gratis
                    </Link>

                    <button
                        type="button"
                        onClick={() => setIsOpen((open) => !open)}
                        aria-expanded={isOpen}
                        aria-controls="menu-movil"
                        aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                        className="-mr-2 flex h-11 w-11 items-center justify-center text-on-surface md:hidden"
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Menú móvil */}
            <div
                id="menu-movil"
                className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
                <div className="overflow-hidden">
                    <ul className="flex flex-col px-4 pb-6 pt-2">
                        {links.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    end={link.path === '/'}
                                    tabIndex={isOpen ? 0 : -1}
                                    className={({ isActive }) =>
                                        `flex items-center justify-between border-b border-outline-variant/40 py-4 text-lg font-semibold ${isActive ? 'text-primary' : 'text-on-surface'}`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {link.name}
                                            {isActive && <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />}
                                        </>
                                    )}
                                </NavLink>
                            </li>
                        ))}
                        <li className="pt-6">
                            <Link
                                to="/contacto"
                                tabIndex={isOpen ? 0 : -1}
                                className="flex w-full items-center justify-center bg-secondary px-6 py-4 text-base font-bold text-on-secondary"
                            >
                                Reservá tu clase gratis
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
