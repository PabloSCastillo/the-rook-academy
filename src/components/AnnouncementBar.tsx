import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { promotions, type Promotion } from '../data/promotions';

/** Segundos que tarda cada promo en cruzar: mantiene la velocidad pareja sin importar cuántas haya. */
const SECONDS_PER_ITEM = 9;

const PromoLink = ({ promo, tabbable }: { promo: Promotion; tabbable: boolean }) => {
    const isExternal = promo.to.startsWith('http');
    const content = (
        <>
            <span className="text-eyebrow rounded-full bg-secondary-fixed px-2.5 py-0.5 text-[11px] text-on-secondary-fixed">{promo.tag}</span>
            <span className="text-[15px] font-semibold text-primary underline-offset-4 decoration-secondary/60 transition-colors group-hover/promo:text-secondary group-hover/promo:underline">
                {promo.text}
            </span>
        </>
    );
    const className = 'group/promo flex items-center gap-3 whitespace-nowrap';
    const tabIndex = tabbable ? 0 : -1;

    return isExternal ? (
        <a href={promo.to} target="_blank" rel="noopener noreferrer" className={className} tabIndex={tabIndex}>
            {content}
        </a>
    ) : (
        <Link to={promo.to} className={className} tabIndex={tabIndex}>
            {content}
        </Link>
    );
};

/** Lista de promos. Se renderiza dos veces para que el bucle no tenga cortes. */
const PromoList = ({ copy }: { copy: 'original' | 'duplicate' }) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy === 'duplicate' || undefined}>
        {promotions.map((promo) => (
            <li key={promo.id} className="flex items-center">
                <PromoLink promo={promo} tabbable={copy === 'original'} />
                <Sparkles aria-hidden="true" className="mx-8 h-3.5 w-3.5 shrink-0 text-secondary/50 md:mx-12" />
            </li>
        ))}
    </ul>
);

/**
 * Barra superior con promociones que se desplazan (marquee).
 * Se pausa al pasar el mouse o al navegar con teclado; con "reducir movimiento" queda quieta.
 */
const AnnouncementBar = () => {
    if (promotions.length === 0) return null;

    const style = { '--marquee-duration': `${promotions.length * SECONDS_PER_ITEM}s` } as CSSProperties;

    return (
        <section aria-label="Promociones y novedades" className="relative h-10 overflow-hidden border-b border-outline-variant/40 bg-surface-container-low">
            <div
                style={style}
                className="flex h-full w-max items-center animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none"
            >
                <PromoList copy="original" />
                <PromoList copy="duplicate" />
            </div>
            {/* Bordes que se desvanecen para que el texto no se corte de golpe */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-surface-container-low to-transparent md:w-16"></div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-surface-container-low to-transparent md:w-16"></div>
        </section>
    );
};

export default AnnouncementBar;
