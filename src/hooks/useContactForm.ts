import { useState } from 'react';
import type { FormEvent } from 'react';
import { sendContactForm } from '../services/contactService';
import { readContactForm, validateContactForm } from '../utils/contactForm';
import type { ContactField, ContactFormErrors } from '../utils/contactForm';

export type ContactFormStatus = 'idle' | 'sending' | 'success' | 'error';

/** Campo trampa para bots: una persona nunca lo ve ni lo completa. */
export const HONEYPOT_FIELD = 'website';

export const useContactForm = () => {
    const [status, setStatus] = useState<ContactFormStatus>('idle');
    const [errors, setErrors] = useState<ContactFormErrors>({});

    const clearError = (field: ContactField) => {
        setErrors((current) => {
            if (!current[field]) return current;
            const next = { ...current };
            delete next[field];
            return next;
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (status === 'sending') return;

        const form = event.currentTarget;
        const formData = new FormData(form);

        // Si un bot completó el campo trampa, simulamos éxito sin enviar nada.
        if (formData.get(HONEYPOT_FIELD)) {
            setStatus('success');
            form.reset();
            return;
        }

        const data = readContactForm(formData);
        const validationErrors = validateContactForm(data);
        setErrors(validationErrors);

        const firstInvalid = (Object.keys(validationErrors) as ContactField[])[0];
        if (firstInvalid) {
            const field = form.elements.namedItem(firstInvalid);
            if (field instanceof HTMLElement) field.focus();
            return;
        }

        setStatus('sending');
        try {
            await sendContactForm(data);
            setStatus('success');
            form.reset();
        } catch (error: unknown) {
            console.error('No se pudo enviar el formulario de contacto:', error);
            setStatus('error');
        }
    };

    return { status, errors, clearError, handleSubmit };
};
