import { delay } from '../../utils/animation';
import { teachers } from '../../data/teachers';
import TeacherCard from './TeacherCard';

const TeachersSection = () => (
    <section id="profesores" aria-labelledby="profesores-titulo" className="bg-surface py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
            <div className="mb-8 px-6 text-center md:mb-12 md:px-8">
                <p className="text-eyebrow text-secondary" data-reveal>Nuestro equipo</p>
                <h2 id="profesores-titulo" className="text-h2 mt-3 text-on-surface" data-reveal style={delay(100)}>
                    Conocé a tus profesores
                </h2>
                <p className="text-lead mx-auto mt-4 max-w-2xl text-on-surface-variant" data-reveal style={delay(200)}>
                    Personas reales que disfrutan enseñar, compartir lo que saben y acompañarte en cada paso de tu aprendizaje.
                </p>
                <div className="mx-auto mt-6 h-1 w-20 bg-primary" data-reveal="line" style={delay(300)}></div>
            </div>

            {/* Móvil: carrusel deslizable que deja ver la siguiente tarjeta. Desde sm: grilla. */}
            <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-4 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-8 lg:grid-cols-4">
                {teachers.map((teacher, index) => (
                    <li key={teacher.id} data-reveal style={delay(index * 120)} className="w-[72%] shrink-0 snap-start sm:w-auto">
                        <TeacherCard teacher={teacher} />
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default TeachersSection;
