import { delay } from '../utils/animation';
import BrandGradientLine from './BrandGradientLine';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
}

/** Encabezado de las páginas internas (Cursos, Blog, Contacto). */
const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
    <section className="relative overflow-hidden bg-primary-gradient px-6 py-10 text-center md:py-14">
        <div aria-hidden="true" className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary-fixed/10 blur-3xl md:animate-drift"></div>
        <h1 className="relative text-h1 text-on-primary animate-enter">{title}</h1>
        {subtitle && <p className="relative text-lead mt-3 text-primary-fixed animate-enter" style={delay(150)}>{subtitle}</p>}
        <BrandGradientLine />
    </section>
);

export default PageHeader;
