import { useEffect } from 'react';

interface SeoProps {
    /** Título de la página. Se completa con " | The Rook English". */
    title: string;
    /** Descripción para Google: 120 a 160 caracteres, con lo que se ofrece y una razón para hacer clic. */
    description: string;
}

const SITE_NAME = 'The Rook English';

const setMeta = (selector: string, content: string) => {
    document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content);
};

/**
 * Título y descripción de cada página. Actualiza las etiquetas que ya existen en index.html
 * (así no quedan duplicadas) y vuelve a los valores del inicio al salir de la página.
 */
const Seo = ({ title, description }: SeoProps) => {
    useEffect(() => {
        const fullTitle = `${title} | ${SITE_NAME}`;
        const previous = {
            title: document.title,
            description: document.head.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
        };

        document.title = fullTitle;
        setMeta('meta[name="description"]', description);
        setMeta('meta[property="og:title"]', fullTitle);
        setMeta('meta[property="og:description"]', description);

        return () => {
            document.title = previous.title;
            setMeta('meta[name="description"]', previous.description);
            setMeta('meta[property="og:title"]', previous.title);
            setMeta('meta[property="og:description"]', previous.description);
        };
    }, [title, description]);

    return null;
};

export default Seo;
