import React from 'react';
import Illustration from '../../components/illustrations/Illustration';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { delay } from '../../utils/animation';

const Blog: React.FC = () => {
    return (
        <div className="bg-surface text-on-surface">
            <main className="pt-26 md:pt-30">
                <Seo
                    title="Blog para aprender inglés"
                    description="Artículos y videos para mejorar tu inglés: gramática, pronunciación, inglés para negocios y consejos para rendir exámenes internacionales."
                />
                <PageHeader title="Blog" subtitle="Artículos y videos para mejorar tu inglés" />
                {/* Hero Section - Ajustado px-8 y max-w para match con Home */}
                <section className="px-6 md:px-8 py-12 md:py-20 bg-surface flex items-center justify-center">
                    <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <div className="text-center lg:text-left" data-reveal>
                            <p className="text-eyebrow text-secondary mb-3">El horizonte intelectual</p>
                            <h2 className="text-h1 text-primary mb-5">
                                Pensamiento crítico en inglés
                            </h2>
                            <p className="text-lead text-on-surface-variant max-w-xl mx-auto lg:mx-0">
                                Explorá nuestra selección de artículos y lecciones en video diseñadas específicamente para el profesional moderno que busca maestría lingüística y cultural.
                            </p>
                        </div>
                        <div className="relative flex justify-center items-center" data-reveal="scale" style={delay(150)}>
                            <div className="absolute -inset-4 bg-primary/5 transform -rotate-3"></div>
                            <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] max-w-md overflow-hidden border-8 md:border-[12px] border-white shadow-xl">
                                <Illustration name="article" decorative />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Video Education Section - Ajustado padding y responsividad */}
                <section className="bg-surface-container-low py-16 md:py-24 px-6 md:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div data-reveal className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 gap-4 text-center md:text-left">
                            <div>
                                <h2 className="text-h2 text-primary mb-2">Lecciones magistrales</h2>
                                <p className="text-on-surface-variant">Video-cápsulas de aprendizaje inmersivo</p>
                            </div>
                            <button className="text-primary font-bold border-b-2 border-secondary pb-1 text-sm">
                                Ver todos los videos
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Featured Video */}
                            <div data-reveal style={delay(100)} className="lg:col-span-8 group relative bg-white overflow-hidden shadow-sm transition-all duration-500 md:hover:-translate-y-1 md:hover:shadow-xl border border-outline-variant/20">
                                <div className="aspect-video relative overflow-hidden">
                                    <Illustration name="video" decorative className="transition-transform duration-500 group-hover:scale-105" />
                                </div>
                                <div className="p-6 md:p-8">
                                    <div className="flex gap-4 mb-4 flex-wrap">
                                        <span className="text-eyebrow bg-surface-container-high text-on-surface px-3 py-1">Nivel avanzado</span>
                                        <span className="text-eyebrow text-on-surface-variant py-1">15 minutos</span>
                                    </div>
                                    <h3 className="text-h2 text-primary mb-3">Estrategias de negociación: el matiz</h3>
                                    <p className="text-on-surface-variant line-clamp-2">Navega conversaciones complejas utilizando estructuras que proyectan autoridad.</p>
                                </div>
                            </div>

                            {/* Secondary Video List */}
                            <div className="lg:col-span-4 flex flex-col gap-4">
                                {[
                                    { title: "Fonética y presencia", cat: "Video reciente", border: "border-secondary" },
                                    { title: "El arte del subjuntivo", cat: "Gramática de élite", border: "border-primary" },
                                    { title: "Networking en Oxford", cat: "Cultura académica", border: "border-outline" }
                                ].map((video, idx) => (
                                    <div key={idx} data-reveal style={delay(200 + idx * 120)} className={`bg-white p-6 group cursor-pointer border-l-4 ${video.border} shadow-sm transition-all duration-300 md:hover:translate-x-2 md:hover:shadow-md`}>
                                        <span className="text-eyebrow block mb-2 text-on-surface-variant">{video.cat}</span>
                                        <h3 className="text-h3 text-primary">{video.title}</h3>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Articles Grid - Consistencia con Services Section de Home */}
                <section className="py-16 md:py-24 px-6 md:px-8 max-w-7xl mx-auto">
                    <div className="text-center mb-12 md:mb-20" data-reveal>
                        <h2 className="text-h2 text-primary">Perspectivas literarias</h2>
                        <div className="w-20 h-1 bg-primary mx-auto mt-6" data-reveal="line" style={delay(150)}></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
                        {[10, 11, 12].map((imgNum, index) => (
                            <article key={imgNum} data-reveal style={delay(index * 120)} className="flex flex-col group">
                                <div className="aspect-[4/3] md:aspect-[4/5] bg-surface-container overflow-hidden mb-6 border border-outline-variant/10">
                                    <Illustration name="article" decorative className="transition-transform duration-700 group-hover:scale-105" />
                                </div>
                                <span className="text-eyebrow text-secondary mb-3">Conocimiento experto</span>
                                <h3 className="text-h3 text-primary mb-3">La ventaja cognitiva en el aprendizaje</h3>
                                <p className="text-on-surface-variant mb-6 leading-relaxed text-sm">Análisis sobre la adquisición de segundas lenguas en entornos de alto nivel.</p>
                                <a className="mt-auto font-bold text-sm text-primary flex items-center group-hover:gap-2 transition-all" href="#">
                                    Leer artículo <span className="ml-2">→</span>
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Newsletter - Ajustado para que no desborde en móvil */}
                <section className="px-4 md:px-8 py-16 md:py-24">
                    <div data-reveal="scale" className="max-w-5xl mx-auto bg-primary text-white p-8 md:p-16 relative overflow-hidden">
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="text-center lg:text-left">
                                <h2 className="text-h2 mb-3">Suscribite al newsletter</h2>
                                <p className="text-white/80 text-base">Análisis lingüísticos y recursos exclusivos.</p>
                            </div>
                            <form className="flex flex-col sm:flex-row gap-0" onSubmit={(e) => e.preventDefault()}>
                                <label htmlFor="blog-newsletter" className="sr-only">Tu email</label>
                                <input
                                    id="blog-newsletter"
                                    className="flex-grow bg-white text-on-surface px-6 py-4 outline-none w-full"
                                    placeholder="Tu email"
                                    type="email"
                                />
                                <button className="bg-secondary text-on-secondary px-8 py-4 font-bold hover:bg-brand-orange-700 transition-colors whitespace-nowrap">
                                    Suscribirme
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Blog;