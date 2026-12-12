/**
 * Imágenes de marca.
 *
 * heroImage: imagen principal del inicio. Mientras sea null se muestra el logo.
 * Para cargarla: guardar el archivo en public/brand/ (WebP, 1200×1500 px, < 200 KB)
 * y poner la ruta, por ejemplo "/brand/hero.webp".
 */
export const brand = {
    name: 'The Rook English',
    logo: '/logo-principal.webp',
    heroImage: null as string | null, // TODO: cargar imagen de marca
    heroImageAlt: 'The Rook English',
};
