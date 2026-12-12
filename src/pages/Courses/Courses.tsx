import { delay } from '../../utils/animation';
import CourseCard from '../../components/CourseCard';
import CourseCTA from '../../components/CourseCTA';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { courses } from '../../data/courses';

const Courses = () => {
    return (
        <div className="bg-surface text-on-surface">
            <main className="pt-26 md:pt-30">
                <Seo
                    title="Cursos de inglés online"
                    description="Cursos de inglés online en vivo: clases particulares, inglés para negocios y preparación de exámenes IELTS, TOEFL y Cambridge. Encontrá el curso ideal para tu objetivo."
                />

                <PageHeader title="Cursos" subtitle="Encontrá el programa ideal para tu objetivo" />

           

                {/* Filtros Académicos */}
                <section className="bg-surface-container-low py-4 md:py-8 px-6 md:px-8 border-b border-outline-variant/30">
                    <div className="max-w-7xl mx-auto overflow-x-auto no-scrollbar">
                        <div className="flex flex-nowrap md:flex-wrap gap-6 md:gap-10 justify-start md:justify-center min-w-max md:min-w-0 pb-2 md:pb-0">
                            {['Todos los cursos', 'Inglés para negocios', 'Preparación de exámenes', 'Clases particulares'].map((cat) => (
                                <button key={cat} className="whitespace-nowrap py-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors border-b-2 border-transparent hover:border-secondary">
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Course Grid */}
                <section className="px-6 md:px-8 py-16 md:py-24">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12 md:mb-16">
                            <h2 className="text-h2 text-primary" data-reveal>Nuestros programas</h2>
                            <div className="w-16 md:w-20 h-1 bg-primary mx-auto mt-4 md:mt-6" data-reveal="line" style={delay(150)}></div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-0 border-none md:border md:border-outline-variant/20">
                            {courses.map((course, index) => (
                                <div key={course.id} data-reveal style={delay(index * 120)} className="bg-surface-container-lowest md:bg-transparent border border-outline-variant/30 md:border-0 overflow-hidden">
                                    <CourseCard
                                        {...course}
                                        isEven={index % 2 !== 0}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                <CourseCTA />
            </main>
        </div>
    );
};

export default Courses;