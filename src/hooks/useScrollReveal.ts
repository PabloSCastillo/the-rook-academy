import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SELECTOR = '[data-reveal]:not(.is-visible)';

/**
 * Activa las animaciones de aparición al hacer scroll: a cada elemento con
 * `data-reveal` le agrega la clase `is-visible` cuando entra en pantalla.
 * También detecta elementos que se agregan después (páginas que cargan de forma diferida).
 * Los estilos están en src/index.css.
 */
export const useScrollReveal = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion || !('IntersectionObserver' in window)) {
            const showAll = () => document.querySelectorAll(SELECTOR).forEach((el) => el.classList.add('is-visible'));
            showAll();
            const mutations = new MutationObserver(showAll);
            mutations.observe(document.body, { childList: true, subtree: true });
            return () => mutations.disconnect();
        }

        const observed = new WeakSet<Element>();
        const intersections = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        intersections.unobserve(entry.target);
                    }
                }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
        );

        const observeNew = () => {
            document.querySelectorAll(SELECTOR).forEach((el) => {
                if (!observed.has(el)) {
                    observed.add(el);
                    intersections.observe(el);
                }
            });
        };

        observeNew();
        const mutations = new MutationObserver(observeNew);
        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            intersections.disconnect();
            mutations.disconnect();
        };
    }, [pathname]);
};
