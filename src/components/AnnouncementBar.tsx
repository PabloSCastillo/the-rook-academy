import type { CSSProperties } from 'react';
import { promotions } from '../data/promotions';

/** Segundos que tarda cada promo en cruzar: mantiene la velocidad pareja sin importar cuántas haya. */
const SECONDS_PER_ITEM = 9;

/** Lista de promos. Se renderiza dos veces para que el bucle no tenga cortes. */
const PromoList = ({ copy }: { copy: 'original' | 'duplicate' }) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy === 'duplicate' || undefined}>
        {promotions.map((promo) => (
            <li key={promo.id} className="flex items-center whitespace-nowrap text-sm font-medium uppercase tracking-wide text-on-surface md:text-base">
                <span>
                    {promo.parts.map((part, index) =>
                        part.strong ? <strong key={index} className="font-bold">{part.text}</strong> : <span key={index}>{part.text}</span>,
                    )}
                </span>
                <span aria-hidden="true" className="mx-6 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary md:mx-8"></span>
            </li>
        ))}
    </ul>
);

/**
 * Barra superior con promociones que se desplazan (marquee). Solo texto, sin links.
 * Se pausa al pasar el mouse para poder leer; con "reducir movimiento" queda quieta.
 */
const AnnouncementBar = () => {
    if (promotions.length === 0) return null;

    const style = { '--marquee-duration': `${promotions.length * SECONDS_PER_ITEM}s` } as CSSProperties;

    return (
        <section aria-label="Promociones y novedades" className="relative h-10 overflow-hidden bg-surface">
            <div
                style={style}
                className="flex h-full w-max items-center animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none"
            >
                <PromoList copy="original" />
                <PromoList copy="duplicate" />
            </div>
            {/* Bordes que se desvanecen para que el texto no se corte de golpe */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-surface to-transparent md:w-16"></div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-surface to-transparent md:w-16"></div>
        </section>
    );
};

export default AnnouncementBar;
