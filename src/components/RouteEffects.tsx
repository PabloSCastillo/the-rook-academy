import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';

/** Efectos globales al cambiar de página: volver arriba y activar animaciones de aparición. */
const RouteEffects = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);

    useScrollReveal();
    return null;
};

export default RouteEffects;
