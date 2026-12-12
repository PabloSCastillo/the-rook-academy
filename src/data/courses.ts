import type { IllustrationName } from '../components/illustrations/Illustration';

export interface Course {
    id: number;
    title: string;
    price: string;
    description: string;
    illustration: IllustrationName;
}

export const courses: Course[] = [
    {
        id: 1,
        title: "Inglés para negocios",
        price: "$299",
        description: "Domine el lenguaje de los mercados internacionales. Comunicación ejecutiva, presentaciones de alto impacto y negociación estratégica.",
        illustration: "business"
    },
    {
        id: 2,
        title: "Preparación de exámenes",
        price: "$350",
        description: "Estrategias avanzadas para certificaciones internacionales (IELTS, TOEFL, Cambridge). Resultados garantizados por expertos examinadores.",
        illustration: "exam"
    },
    // ... añade el resto de los cursos aquí
];