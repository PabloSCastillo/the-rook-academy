interface PageHeaderProps {
    title: string;
    subtitle?: string;
}

/** Encabezado de las páginas internas (Cursos, Blog, Contacto). */
const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
    <section className="relative overflow-hidden bg-primary-gradient px-6 py-10 text-center md:py-14">
        <h1 className="text-h1 text-on-primary">{title}</h1>
        {subtitle && <p className="text-lead mt-3 text-primary-fixed">{subtitle}</p>}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-brand-gradient"></div>
    </section>
);

export default PageHeader;
