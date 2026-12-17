/** Datos de contacto de The Rook English (única fuente de verdad). */
export const contact = {
    whatsappNumber: '5493513208903', // formato internacional, sin "+" ni espacios
    whatsappDisplay: '+54 9 3513 20-8903',
    email: 'admissions@rookacademy.com', // TODO: reemplazar por el email definitivo
};

/** Arma el link de WhatsApp con un mensaje ya escrito. */
export const whatsappLink = (message?: string) =>
    `https://wa.me/${contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export type SocialNetwork = 'instagram' | 'facebook';

export interface SocialLink {
    network: SocialNetwork;
    label: string;
    handle: string;
    url: string;
}

/** Redes sociales oficiales de The Rook English. */
export const socialLinks: SocialLink[] = [
    { network: 'instagram', label: 'Instagram', handle: '@therookenglish', url: 'https://www.instagram.com/therookenglish/' },
    { network: 'facebook', label: 'Facebook', handle: 'The Rook English', url: 'https://www.facebook.com/profile.php?id=61597866562179' },
];
