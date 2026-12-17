type ContactTextField = 'name' | 'email' | 'phone' | 'subject' | 'message';

export type ContactField = ContactTextField | 'consent';

export type ContactFormData = Record<ContactTextField, string> & { consent: boolean };

/** Texto que acepta la persona; se guarda junto al lead como constancia. */
export const CONSENT_TEXT = 'Acepto que The Rook English use mis datos para responder mi consulta y contactarme.';

export type ContactFormErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
    name: { min: 2, max: 100 },
    email: { max: 254 },
    phone: { minDigits: 8, maxDigits: 15, max: 25 },
    subject: { max: 150 },
    message: { min: 10, max: 2000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const readText = (formData: FormData, field: ContactTextField): string => {
    const value = formData.get(field);
    return typeof value === 'string' ? value.trim() : '';
};

/** Lee los campos del formulario como texto limpio (sin espacios sobrantes). */
export const readContactForm = (formData: FormData): ContactFormData => ({
    name: readText(formData, 'name'),
    email: readText(formData, 'email'),
    phone: readText(formData, 'phone'),
    subject: readText(formData, 'subject'),
    message: readText(formData, 'message'),
    consent: formData.get('consent') === 'on',
});

/** Valida los datos del formulario. Devuelve un objeto vacío si todo está bien. */
export const validateContactForm = (data: ContactFormData): ContactFormErrors => {
    const errors: ContactFormErrors = {};

    if (data.name.length < CONTACT_LIMITS.name.min) {
        errors.name = 'Escribí tu nombre.';
    } else if (data.name.length > CONTACT_LIMITS.name.max) {
        errors.name = `El nombre puede tener hasta ${CONTACT_LIMITS.name.max} caracteres.`;
    }

    if (!data.email) {
        errors.email = 'Escribí tu correo para que podamos responderte.';
    } else if (data.email.length > CONTACT_LIMITS.email.max || !EMAIL_PATTERN.test(data.email)) {
        errors.email = 'Revisá el correo: parece que no está completo.';
    }

    if (data.phone) {
        const digits = data.phone.replace(/\D/g, '').length;
        const onlyPhoneChars = /^\+?[\d\s().-]+$/.test(data.phone);
        if (!onlyPhoneChars || digits < CONTACT_LIMITS.phone.minDigits || digits > CONTACT_LIMITS.phone.maxDigits) {
            errors.phone = 'Revisá el número: escribilo con código de área, por ejemplo 351 123-4567.';
        }
    }

    if (data.subject.length > CONTACT_LIMITS.subject.max) {
        errors.subject = `El asunto puede tener hasta ${CONTACT_LIMITS.subject.max} caracteres.`;
    }

    if (data.message.length < CONTACT_LIMITS.message.min) {
        errors.message = 'Contanos un poco más sobre lo que buscás.';
    } else if (data.message.length > CONTACT_LIMITS.message.max) {
        errors.message = `El mensaje puede tener hasta ${CONTACT_LIMITS.message.max} caracteres.`;
    }

    if (!data.consent) {
        errors.consent = 'Necesitamos tu autorización para poder responderte.';
    }

    return errors;
};
