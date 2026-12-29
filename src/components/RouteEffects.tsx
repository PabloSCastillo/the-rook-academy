import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';

/** Cuánto esperamos a que aparezca el destino de un ancla (las páginas se cargan de forma diferida). */
const HASH_TARGET_TIMEOUT_MS = 3000;

/**
 * Efectos globales al cambiar de página: volver arriba (o ir al ancla del link,
 * por ejemplo /contacto#formulario) y activar animaciones de aparición.
 */
const RouteEffects = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const targetId = decodeURIComponent(hash.slice(1));
        if (!targetId) {
            window.scrollTo({ top: 0, behavior: 'instant' });
            return;
        }

        let frame = 0;
        const startedAt = performance.now();
        const scrollToTarget = () => {
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ block: 'start' });
                return;
            }
            if (performance.now() - startedAt < HASH_TARGET_TIMEOUT_MS) {
                frame = requestAnimationFrame(scrollToTarget);
            }
        };
        scrollToTarget();
        return () => cancelAnimationFrame(frame);
    }, [pathname, hash]);

    useScrollReveal();
    return null;
};

export default RouteEffects;
