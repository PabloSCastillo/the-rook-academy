import { ArrowRight, BriefcaseBusiness, ScrollText, User } from 'lucide-react';
import BrandImage from '../../components/BrandImage';
import TeachersSection from '../../components/teachers/TeachersSection';

const Home = () => {
    return (
        <div className="min-h-screen bg-background text-on-surface font-body">
            {/* Header con Video de Fondo */}
            <header className="relative lg:min-h-[90vh] flex items-center justify-center overflow-hidden px-6 md:px-8 pt-28 pb-16 md:pt-36 md:pb-24 bg-surface-inverse">
                {/* Fondo de marca (sin video: carga instantánea) */}
                <div aria-hidden="true" className="absolute inset-0 z-0">
                    <div className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-primary-container/40 blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-secondary-container/20 blur-3xl"></div>
                    <div className="absolute bottom-0 inset-x-0 h-2 bg-brand-gradient"></div>
                </div>

                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
                    <div className="text-center lg:text-left">
                        <h1 className="text-display text-white mb-6">
                            Que el inglés no sea <span className="text-highlight">tu límite</span>
                        </h1>
                        <p className="text-lead text-white/90 max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10">
                            Transformamos tu potencial profesional con una metodología de élite, diseñada para arquitectos del lenguaje que buscan la excelencia global.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button className="bg-secondary text-on-secondary px-8 py-4 font-bold hover:bg-brand-orange-700 transition-colors shadow-lg">
                                Reservá tu clase gratis
                            </button>
                            <button className="border-2 border-white text-white px-8 py-4 font-bold hover:bg-white hover:text-primary transition-colors">
                                Ver cursos
                            </button>
                        </div>
                    </div>

                    {/* Imagen de marca (espacio reservado, ver src/data/brand.ts) */}
                    <div className="relative flex justify-center items-center mx-auto w-3/4 max-w-xs sm:max-w-sm lg:max-w-md lg:w-full">
                        <div aria-hidden="true" className="absolute -inset-4 bg-white/5 transform -rotate-3"></div>
                        <BrandImage />
                    </div>
                </div>
            </header>

            {/* Services Section */}
            <section className="py-16 md:py-24 px-6 md:px-8 bg-surface-container-low">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 md:mb-20">
                        <p className="text-eyebrow text-secondary">Nuestra excelencia</p>
                        <h2 className="text-h2 text-on-surface mt-3">Programas especializados</h2>
                        <div className="w-20 h-1 bg-primary mx-auto mt-6"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline-variant/30">
                        {[
                            { title: "Clases particulares", Icon: User, desc: "Atención personalizada y ritmo adaptado a tus objetivos específicos." },
                            { title: "Inglés para negocios", Icon: BriefcaseBusiness, desc: "Dominio técnico para presentaciones y entornos corporativos internacionales." },
                            { title: "Preparación de exámenes", Icon: ScrollText, desc: "Estrategias avanzadas para certificar tu nivel en TOEFL, IELTS y Cambridge." }
                        ].map((service, index) => (
                            <div key={index} className="group bg-surface-container-lowest p-8 md:p-12 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-outline-variant/30 last:border-0 hover:bg-primary transition-colors duration-500">
                                <div className="w-16 h-16 bg-surface-container-low flex items-center justify-center mb-6 md:mb-8 group-hover:bg-white transition-colors">
                                    <service.Icon aria-hidden="true" strokeWidth={1.75} className="h-7 w-7 text-primary" />
                                </div>
                                <h3 className="text-h3 mb-3 group-hover:text-white">{service.title}</h3>
                                <p className="text-on-surface-variant group-hover:text-white/80 leading-relaxed mb-6 md:mb-8">{service.desc}</p>
                                <a className="mt-auto inline-flex items-center text-primary group-hover:text-white font-bold text-sm" href="#">
                                    Saber más <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <TeachersSection />
        </div>
    );
};

export default Home;