/**
 * Catálogo de cursos de The Rook English.
 * Textos confirmados por The Rook English (dic. 2026).
 * Los precios no se publican: se envían por WhatsApp.
 */

export type CourseFamilyId = 'a-tu-medida' | 'con-calendario' | 'clubes';

export interface CourseFamily {
    id: CourseFamilyId;
    name: string;
    description: string;
}

export type CourseModality = 'individual' | 'grupal' | 'individual-o-grupal';

export interface Course {
    /** Slug estable, usado como key y en URLs futuras (/cursos/:slug). */
    id: string;
    name: string;
    family: CourseFamilyId;
    tagline: string;
    description: string;
    audience: string;
    modality: CourseModality;
    /** Frecuencia y duración de cada clase. */
    schedule: string;
    /** Duración total del programa, si aplica. */
    duration?: string;
    groupSize?: string;
    start: string;
    ctaLabel: string;
    /** Texto bajo el botón de WhatsApp. Si falta, se usa el mensaje general. */
    ctaHint?: string;
    note?: string;
}

export const courseFamilies: CourseFamily[] = [
    {
        id: 'a-tu-medida',
        name: 'A tu medida',
        description: 'Clases que se adaptan a tus objetivos y a tu agenda. Empezás cuando quieras, todo el año.',
    },
    {
        id: 'con-calendario',
        name: 'Programas',
        description: 'Cursos con fechas de inicio programadas, grupos reducidos y una estrategia de aprendizaje clara para que sigas avanzando en tu inglés.',
    },
    {
        id: 'clubes',
        name: 'Clubs',
        description: 'Un encuentro por semana para que practiques inglés en un ambiente relajado. Pensado para que te animes a hablar y mantengas tu inglés activo.',
    },
];

export const modalityLabels: Record<CourseModality, string> = {
    individual: 'Clases individuales',
    grupal: 'Clases grupales',
    'individual-o-grupal': 'Individual o grupal',
};

export const courses: Course[] = [
    {
        id: 'premium',
        name: 'Premium',
        family: 'a-tu-medida',
        tagline: 'Inglés 100% enfocado en vos',
        description: 'Clases personalizadas para quienes tienen necesidades concretas o poco tiempo y buscan una propuesta flexible, enfocada en lo que realmente necesitan.',
        audience: 'Para quienes tienen objetivos específicos o poco tiempo y quieren armar su propio plan.',
        modality: 'individual',
        schedule: 'Elegí la duración de las clases: 1 h, 1:30 h, 2 h o 3 h por semana',
        start: 'Elegí días y horarios',
        ctaLabel: 'Armá tu plan',
        ctaHint: 'Consultanos para recibir toda la información',
    },
    {
        id: 'in-company',
        name: 'In Company',
        family: 'a-tu-medida',
        tagline: 'Inglés diseñado para los desafíos de tu equipo',
        description: 'Preparamos clases de inglés según las necesidades de tu empresa y lo que tu equipo necesita para comunicarse mejor en el trabajo.',
        audience: 'Para empresas que quieren capacitar a sus colaboradores.',
        modality: 'individual-o-grupal',
        schedule: 'Elegí la duración de las clases: 1 h, 1:30 h, 2 h o 3 h por semana',
        start: 'Elegí días y horarios',
        ctaLabel: 'Contanos qué necesita tu equipo',
    },
    {
        id: 'groups',
        name: 'Small Groups',
        family: 'con-calendario',
        tagline: 'Completá una etapa cada 3 meses',
        description: 'Clases dinámicas en grupos reducidos, con seguimiento continuo y objetivos claros para que desarrolles tus habilidades. Completá etapas con un objetivo concreto.',
        audience: 'Para quienes quieren avanzar con constancia, en grupo y por etapas claras.',
        modality: 'grupal',
        schedule: '2 clases por semana de 1:30 h, en días y horarios predeterminados',
        duration: 'Anual, en etapas de 3 meses',
        groupSize: 'De 3 a 6 alumnos',
        start: 'Comienzan en marzo', // TODO: confirmar fecha exacta de inicio
        ctaLabel: 'Reservá tu lugar',
        ctaHint: 'Consultanos para recibir toda la información',
    },
    {
        id: 'ielts',
        name: 'IELTS',
        family: 'con-calendario',
        tagline: 'Llegá seguro al examen y lográ tu objetivo',
        description: 'Grupos reducidos y un plan de 5 meses pensado exclusivamente para que rindas IELTS con confianza.', // TODO: confirmar versión (Academic o General Training) y si incluye simulacros
        audience: 'Para quienes necesitan rendir IELTS para estudiar, trabajar o emigrar.',
        modality: 'grupal',
        schedule: '2 clases por semana de 1:30 h, en días y horarios predeterminados',
        duration: '5 meses',
        groupSize: 'De 3 a 6 alumnos',
        start: 'Comienzan en marzo', // TODO: confirmar fecha exacta de inicio
        ctaLabel: 'Te contamos cómo es',
        ctaHint: 'Consultanos para recibir toda la información',
        note: 'No somos centro examinador: te preparamos para rendir en un centro oficial.',
    },
    {
        id: 'summer-stories',
        name: 'Reading Club',
        family: 'clubes',
        tagline: 'Historias que despiertan conversaciones',
        description: 'Leemos cuentos cortos en inglés, los debatimos y aprendemos a través de las historias.',
        audience: 'Para quienes quieren sumar práctica leyendo y conversando.',
        modality: 'grupal',
        schedule: '1 encuentro por semana de 1:30 h', // TODO: confirmar duración del encuentro
        start: 'Comienza la primera semana de cada mes', // TODO: confirmar cupo
        ctaLabel: 'Sumate',
        ctaHint: 'Escribinos y te pasamos toda la info',
    },
    {
        id: 'speaking-club',
        name: 'Speaking Club',
        family: 'clubes',
        tagline: 'Perdele el miedo a hablar',
        description: 'Un espacio para practicar inglés a través de conversaciones sobre temas actuales y clásicos que nunca pasan de moda. Ganá fluidez, soltate al hablar y expresá tus ideas con más confianza.',
        audience: 'Para quienes quieren perderle el miedo a hablar y sumar práctica.',
        modality: 'grupal',
        schedule: '1 encuentro por semana de 1:30 h', // TODO: confirmar duración del encuentro
        start: 'Comienza la primera semana de cada mes', // TODO: confirmar cupo
        ctaLabel: 'Sumate',
        ctaHint: 'Escribinos y te pasamos toda la info',
    },
];

export const isCourseFamilyId = (value: string | null): value is CourseFamilyId =>
    courseFamilies.some((family) => family.id === value);

/** Anchos disponibles de la portada de cada curso (public/cursos/<id>-<ancho>.webp, 16:9). */
const COVER_WIDTHS = [640, 1200] as const;
export const COVER_SIZE = { width: 1200, height: 675 } as const;

export const courseCover = (id: Course['id']) => ({
    src: `/cursos/${id}-640.webp`,
    srcSet: COVER_WIDTHS.map((width) => `/cursos/${id}-${width}.webp ${width}w`).join(', '),
});
