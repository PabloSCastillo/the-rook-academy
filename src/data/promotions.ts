/**
 * Promociones y novedades que se muestran en la barra superior (marquee).
 * Para agregar, quitar o cambiar una promo, editar esta lista: la barra se adapta sola.
 *
 * Cada promo es una sola frase corta y concreta (idealmente menos de 60 caracteres),
 * dividida en tramos para destacar en negrita lo importante. Se muestra en mayúsculas.
 * La barra es solo texto: no lleva links.
 *
 * Usar solo promociones reales y vigentes: una urgencia falsa resta confianza.
 */
/** Tramo de texto de una promo. Los tramos con strong: true se destacan en negrita. */
export interface PromotionPart {
    text: string;
    strong?: boolean;
}

export interface Promotion {
    id: string;
    parts: PromotionPart[];
}

// Novedades tomadas del informe de cursos (dic. 2026). Ordenadas por lo que arranca antes.
// TODO: sumar descuentos o promociones reales cuando estén definidos.
export const promotions: Promotion[] = [
    { id: 'premium', parts: [{ text: 'Clases Premium', strong: true }, { text: ' a tu medida' }] },
    { id: 'clubes-verano', parts: [{ text: 'Summer Stories & Speaking Workshop', strong: true }] },
    { id: 'ielts', parts: [{ text: 'Preparación para el ' }, { text: 'examen internacional IELTS', strong: true }] },
    { id: 'groups', parts: [{ text: 'Small Groups', strong: true }, { text: ': grupos de 3 a 6 alumnos' }] },
];
