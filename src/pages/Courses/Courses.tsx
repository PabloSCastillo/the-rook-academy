import { delay } from '../../utils/animation';
import CourseCard from '../../components/CourseCard';
import CourseCTA from '../../components/CourseCTA';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import { courseFamilies, courses, type CourseFamilyId } from '../../data/courses';
import { useCourseFamilyFilter } from '../../hooks/useCourseFamilyFilter';

const filters: { id: CourseFamilyId | null; label: string }[] = [
    { id: null, label: 'Todos los cursos' },
    ...courseFamilies.map((family) => ({ id: family.id, label: family.name })),
];

const Courses = () => {
    const { selected, select } = useCourseFamilyFilter();
    const visibleFamilies = selected ? courseFamilies.filter((family) => family.id === selected) : courseFamilies;

    return (
        <div className="bg-surface text-on-surface">
            <main className="pt-26 md:pt-30">
                <Seo
                    title="Cursos de inglés online"
                    description="Cursos de inglés online en vivo: clases individuales Premium, grupos reducidos, preparación para el IELTS, inglés In Company y clubes de lectura y conversación."
                />

                <PageHeader title="Cursos" subtitle="Encontrá el programa ideal para tu objetivo" />

                {/* Filtro por familia de cursos */}
                <nav aria-label="Filtrar cursos" className="border-b border-outline-variant/30 bg-surface-container-low px-6 py-4 md:px-8 md:py-6">
                    <div className="no-scrollbar mx-auto max-w-7xl overflow-x-auto">
                        <ul className="flex min-w-max flex-nowrap justify-start gap-2 md:min-w-0 md:flex-wrap md:justify-center md:gap-4">
                            {filters.map((filter) => {
                                const isActive = selected === filter.id;
                                return (
                                    <li key={filter.label}>
                                        <button
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => select(filter.id)}
                                            className={`min-h-11 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isActive ? 'border-secondary text-primary' : 'border-transparent text-on-surface-variant hover:border-secondary/50 hover:text-primary'}`}
                                        >
                                            {filter.label}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </nav>

                {visibleFamilies.map((family, familyIndex) => {
                    const familyCourses = courses.filter((course) => course.family === family.id);
                    const headingId = `familia-${family.id}`;
                    return (
                        <section
                            key={family.id}
                            aria-labelledby={headingId}
                            className={`px-6 py-16 md:px-8 md:py-20 ${familyIndex % 2 === 1 ? 'bg-surface-container-low' : ''}`}
                        >
                            <div className="mx-auto max-w-7xl">
                                <div className="mb-10 max-w-2xl md:mb-12">
                                    <h2 id={headingId} className="text-h2 text-primary" data-reveal>{family.name}</h2>
                                    <div className="mt-4 h-1 w-16 bg-secondary md:w-20" data-reveal="line" style={delay(150)}></div>
                                    <p className="text-lead mt-5 text-on-surface-variant" data-reveal style={delay(200)}>{family.description}</p>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                                    {familyCourses.map((course, index) => (
                                        <div key={course.id} data-reveal style={delay(index * 120)}>
                                            <CourseCard course={course} familyName={family.name} priority={familyIndex === 0 && index === 0} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    );
                })}

                <CourseCTA />
            </main>
        </div>
    );
};

export default Courses;
