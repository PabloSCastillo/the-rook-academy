/** Datos de contacto de The Rook English (única fuente de verdad). */
export const contact = {
    whatsappNumber: '5493513208903', // formato internacional, sin "+" ni espacios
    whatsappDisplay: '+54 9 3513 20-8903',
    email: 'admissions@rookacademy.com', // TODO: reemplazar por el email definitivo
};

/** Arma el link de WhatsApp con un mensaje ya escrito. */
export const whatsappLink = (message?: string) =>
    `https://wa.me/${contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
