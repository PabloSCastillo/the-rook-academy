/** Datos de contacto de The Rook English (única fuente de verdad). */
export const contact = {
    whatsappNumber: '5493573451882', // formato internacional, sin "+" ni espacios
    whatsappDisplay: '+54 9 3573 45-1882',
    email: 'admissions@rookacademy.com', // TODO: reemplazar por el email definitivo
};

/** Arma el link de WhatsApp con un mensaje ya escrito. */
export const whatsappLink = (message?: string) =>
    `https://wa.me/${contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
