interface BrandGradientLineProps {
    className?: string;
}

/**
 * Franja con los colores del logo que se desplaza en bucle.
 * Se anima con transform (la resuelve la placa de video), no con background-position.
 */
const BrandGradientLine = ({ className = 'h-1' }: BrandGradientLineProps) => (
    <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 overflow-hidden ${className}`}>
        <div className="h-full w-[200%] bg-brand-gradient-loop animate-marquee [--marquee-duration:12s]"></div>
    </div>
);

export default BrandGradientLine;
