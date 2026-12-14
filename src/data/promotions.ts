/**
 * Promociones y novedades que se muestran en la barra superior (marquee).
 * Para agregar, quitar o cambiar una promo, editar esta lista: la barra se adapta sola.
 *
 * Cada promo es una sola frase corta y concreta (idealmente menos de 60 caracteres).
 * La barra es solo texto: no lleva links.
 *
 * Usar solo promociones reales y vigentes: una urgencia falsa resta confianza.
 */
export interface Promotion {
    id: string;
    text: string;
}

// TODO: reemplazar por las promociones reales del momento (descuentos, fechas de inicio, cursos nuevos).
export const promotions: Promotion[] = [
    { id: 'clase-gratis', text: 'Clase de prueba gratis para conocer nuestra metodología' },
    { id: 'test-nivel', text: 'Test de nivel gratuito en 15 minutos' },
    { id: 'examenes', text: 'Preparación para IELTS, TOEFL y Cambridge' },
    { id: 'online', text: 'Clases en vivo 100% online desde cualquier lugar de Argentina' },
];
