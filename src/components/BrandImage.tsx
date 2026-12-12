import { brand } from '../data/brand';

/**
 * Espacio reservado para la imagen principal de marca del inicio.
 * Mientras brand.heroImage sea null muestra el logo.
 */
const BrandImage = () => (
    <div className="relative aspect-[4/5] w-full overflow-hidden border-8 md:border-[12px] border-white shadow-2xl">
        {brand.heroImage ? (
            <img
                src={brand.heroImage}
                alt={brand.heroImageAlt}
                width={1200}
                height={1500}
                fetchPriority="high"
                className="h-full w-full object-cover"
            />
        ) : (
            <div className="flex h-full w-full items-center justify-center bg-surface">
                <img src={brand.logo} alt={brand.name} width={320} height={320} fetchPriority="high" className="w-3/4" />
                {import.meta.env.DEV && (
                    <span className="text-eyebrow absolute inset-x-0 bottom-4 text-center text-[10px] text-on-surface-variant">
                        Espacio reservado · imagen de marca 1200×1500 px
                    </span>
                )}
            </div>
        )}
    </div>
);

export default BrandImage;
