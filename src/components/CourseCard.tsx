import { CalendarDays, Clock, MessageCircle, Timer, Users, type LucideIcon } from 'lucide-react';
import { COVER_SIZE, courseCover, modalityLabels, type Course } from '../data/courses';
import { whatsappLink } from '../data/contact';

const DEFAULT_CTA_HINT = 'Te pasamos los valores por WhatsApp';

interface CourseCardProps {
    course: Course;
    familyName: string;
    /** true solo en la primera tarjeta visible: carga la imagen sin esperar (mejora el LCP). */
    priority?: boolean;
}

interface Detail {
    Icon: LucideIcon;
    label: string;
    value: string;
}

const CourseCard = ({ course, familyName, priority = false }: CourseCardProps) => {
    const cover = courseCover(course.id);
    const details: Detail[] = [
        { Icon: Users, label: 'Modalidad', value: course.groupSize ? `${modalityLabels[course.modality]} · ${course.groupSize}` : modalityLabels[course.modality] },
        { Icon: Clock, label: 'Frecuencia', value: course.schedule },
        ...(course.duration ? [{ Icon: Timer, label: 'Duración', value: course.duration }] : []),
        { Icon: CalendarDays, label: 'Inicio', value: course.start },
    ];

    return (
        <article className="group flex h-full flex-col border border-outline-variant/30 bg-surface-container-lowest transition-all duration-500 md:hover:-translate-y-1 md:hover:shadow-xl md:hover:shadow-primary/10">
            <div className="aspect-[16/9] overflow-hidden bg-surface-container-low">
                <img
                    src={cover.src}
                    srcSet={cover.srcSet}
                    sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                    width={COVER_SIZE.width}
                    height={COVER_SIZE.height}
                    alt={`${course.name}: ${course.tagline}`}
                    loading={priority ? 'eager' : 'lazy'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-eyebrow text-secondary">{familyName}</p>
                <h3 className="text-h3 mt-2 text-on-surface">{course.name}</h3>
                <p className="mt-1 font-semibold text-primary">{course.tagline}</p>
                <p className="mt-4 leading-relaxed text-on-surface-variant">{course.description}</p>

                <dl className="mt-6 space-y-3 border-t border-outline-variant/30 pt-6 text-sm">
                    {details.map(({ Icon, label, value }) => (
                        <div key={label} className="flex gap-3">
                            <dt className="shrink-0">
                                <Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-4 w-4 text-primary" />
                                <span className="sr-only">{label}</span>
                            </dt>
                            <dd className="text-on-surface">{value}</dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-6 text-sm italic text-on-surface-variant">{course.audience}</p>
                {course.note && <p className="mt-2 text-xs text-on-surface-variant">{course.note}</p>}

                <div className="mt-auto pt-8">
                    <a
                        href={whatsappLink(`¡Hola! Quiero información sobre el curso ${course.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-12 w-full items-center justify-center gap-2 bg-secondary px-6 py-3 text-center text-sm font-bold text-on-secondary transition-colors duration-300 hover:bg-brand-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                        <MessageCircle aria-hidden="true" className="h-4 w-4" />
                        {course.ctaLabel}
                        <span className="sr-only"> (abre WhatsApp)</span>
                    </a>
                    <p className="mt-3 text-center text-xs text-on-surface-variant">{course.ctaHint ?? DEFAULT_CTA_HINT}</p>
                </div>
            </div>
        </article>
    );
};

export default CourseCard;
