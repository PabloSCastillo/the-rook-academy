import { ArrowRight, CalendarDays, MessagesSquare, UserRound, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandImage from '../../components/BrandImage';
import BrandGradientLine from '../../components/BrandGradientLine';
// Profesores ocultos hasta tener sus datos y fotos: descomentar este import y <TeachersSection /> más abajo.
// import TeachersSection from '../../components/teachers/TeachersSection';
import { delay } from '../../utils/animation';
import { courseFamilies, courses, type CourseFamilyId } from '../../data/courses';

const familyIcons: Record<CourseFamilyId, LucideIcon> = {
    'a-tu-medida': UserRound,
    'con-calendario': CalendarDays,
    clubes: MessagesSquare,
};

const Home = () => {
    return (
        <div className="min-h-screen bg-background text-on-surface font-body">
            <header className="relative lg:min-h-[90vh] flex items-center justify-center overflow-hidden px-6 md:px-8 pt-38 pb-16 md:pt-46 md:pb-24 bg-surface-inverse">
                {/* Fondo de marca animado: manchas de color que se mueven lento */}
                <div aria-hidden="true" className="absolute inset-0 z-0">
                    <div className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-primary-container/40 blur-3xl md:animate-drift"></div>
                    <div className="absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-secondary-container/20 blur-3xl md:animate-drift-reverse"></div>
                    <div className="absolute top-1/3 left-1/2 hidden h-64 w-64 rounded-full bg-highlight/10 blur-3xl lg:block lg:animate-drift"></div>
                    <BrandGradientLine className="h-2" />
                </div>

                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
                    <div className="text-center lg:text-left">
                        <h1 className="text-display text-white mb-6 animate-enter">
                            Que el inglés no sea <span className="text-highlight">tu límite</span>
                        </h1>
                        <p className="text-lead text-white/90 max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10 animate-enter" style={delay(150)}>
                            Hablá con más confianza. Comunicate con claridad. Llevá tu inglés al próximo nivel con una metodología que combina práctica, estrategia y acompañamiento.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-enter" style={delay(300)}>
                            <Link
                                to="/cursos"
                                className="group/cta inline-flex items-center justify-center gap-2 bg-secondary px-8 py-4 font-bold text-on-secondary shadow-lg transition-all duration-300 hover:bg-brand-orange-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:hover:-translate-y-0.5"
                            >
                                Ver cursos
                                <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1" />
                            </Link>
                        </div>
                    </div>

                    {/* Imagen de marca (espacio reservado, ver src/data/brand.ts) */}
                    <div className="relative flex justify-center items-center mx-auto w-3/4 max-w-xs sm:max-w-sm lg:max-w-md lg:w-full animate-enter" style={delay(450)}>
                        <div className="relative w-full lg:animate-float">
                            <div aria-hidden="true" className="absolute -inset-4 bg-white/5 -rotate-3 transition-transform duration-700 lg:hover:rotate-0"></div>
                            <BrandImage />
                        </div>
                    </div>
                </div>
            </header>

            {/* Familias de cursos */}
            <section className="py-16 md:py-24 px-6 md:px-8 bg-surface-container-low">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 md:mb-20">
                        <p className="text-eyebrow text-secondary" data-reveal>Nuestros cursos</p>
                        <h2 className="text-h2 text-on-surface mt-3" data-reveal style={delay(100)}>Elegí cómo querés aprender</h2>
                        <div className="w-20 h-1 bg-primary mx-auto mt-6" data-reveal="line" style={delay(250)}></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline-variant/30 md:border-0 md:gap-6">
                        {courseFamilies.map((family, index) => {
                            const Icon = familyIcons[family.id];
                            const names = courses.filter((course) => course.family === family.id).map((course) => course.name).join(' · ');
                            return (
                                <Link
                                    key={family.id}
                                    to={`/cursos?familia=${family.id}`}
                                    data-reveal
                                    style={delay(index * 120)}
                                    className="group relative bg-surface-container-lowest p-8 md:p-12 flex flex-col items-center text-center border-b border-outline-variant/30 last:border-b-0 md:border md:last:border-b transition-all duration-500 hover:bg-primary md:hover:-translate-y-2 md:hover:shadow-2xl md:hover:shadow-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    <div className="w-16 h-16 bg-surface-container-low flex items-center justify-center mb-6 md:mb-8 transition-all duration-500 group-hover:bg-white group-hover:scale-110 group-hover:-rotate-6">
                                        <Icon aria-hidden="true" strokeWidth={1.75} className="h-7 w-7 text-primary" />
                                    </div>
                                    <h3 className="text-h3 mb-2 group-hover:text-white">{family.name}</h3>
                                    <p className="text-sm font-semibold text-secondary group-hover:text-highlight mb-4">{names}</p>
                                    <p className="text-on-surface-variant group-hover:text-white/80 leading-relaxed mb-6 md:mb-8">{family.description}</p>
                                    <span className="mt-auto inline-flex items-center text-primary group-hover:text-white font-bold text-sm">
                                        Ver cursos <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* <TeachersSection /> */}
        </div>
    );
};

export default Home;