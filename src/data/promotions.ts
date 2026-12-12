/**
 * Promociones y novedades que se muestran en la barra superior (marquee).
 * Para agregar, quitar o cambiar una promo, editar esta lista: la barra se adapta sola.
 *
 * - tag:  etiqueta corta y destacada (1 o 2 palabras): "Nuevo", "Promo", "Gratis", "Últimos cupos".
 * - text: el mensaje, corto y concreto (idealmente menos de 60 caracteres).
 * - to:   a dónde lleva al hacer clic: una ruta interna ("/cursos") o un link externo (WhatsApp).
 *
 * Usar solo promociones reales y vigentes: una urgencia falsa resta confianza.
 */
export interface Promotion {
    id: string;
    tag: string;
    text: string;
    to: string;
}

// TODO: reemplazar por las promociones reales del momento (descuentos, fechas de inicio, cursos nuevos).
export const promotions: Promotion[] = [
    { id: 'clase-gratis', tag: 'Gratis', text: 'Reservá tu clase de prueba sin costo', to: '/contacto' },
    { id: 'test-nivel', tag: 'Test de nivel', text: 'Descubrí tu nivel de inglés en 15 minutos', to: '/contacto' },
    { id: 'examenes', tag: 'Cursos', text: 'Preparación para IELTS, TOEFL y Cambridge', to: '/cursos' },
    { id: 'online', tag: '100% online', text: 'Clases en vivo desde cualquier lugar de Argentina', to: '/cursos' },
];
