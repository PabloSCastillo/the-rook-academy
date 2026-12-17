import { CONSENT_TEXT } from '../utils/contactForm';
import type { ContactFormData } from '../utils/contactForm';

const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Lo que recibe el Webhook de n8n en el body (JSON). Los nombres en español
 * son los que espera el workflow "Captación de leads - Formulario web".
 */
export interface ContactSubmission {
    nombre: string;
    email: string;
    telefono: string;
    asunto: string;
    mensaje: string;
    consentimiento: boolean;
    consentimiento_texto: string;
    origen_url: string;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    enviado_en: string;
}

const getWebhookUrl = (): URL => {
    const raw = import.meta.env.VITE_N8N_CONTACT_WEBHOOK_URL;
    if (!raw) {
        throw new Error('Falta configurar VITE_N8N_CONTACT_WEBHOOK_URL.');
    }
    const url = new URL(raw);
    // Solo HTTPS (se permite http en localhost para probar con n8n local).
    const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
    if (url.protocol !== 'https:' && !(isLocal && url.protocol === 'http:')) {
        throw new Error('La URL del Webhook de n8n debe usar https.');
    }
    return url;
};

/** Envía el formulario de contacto al Webhook de n8n con un POST JSON. */
export const sendContactForm = async (data: ContactFormData): Promise<void> => {
    const params = new URLSearchParams(window.location.search);
    const body: ContactSubmission = {
        nombre: data.name,
        email: data.email,
        telefono: data.phone,
        asunto: data.subject,
        // El workflow no tiene columna de asunto: lo sumamos al mensaje para no perderlo.
        mensaje: data.subject ? `Asunto: ${data.subject}\n\n${data.message}` : data.message,
        consentimiento: data.consent,
        consentimiento_texto: CONSENT_TEXT,
        origen_url: window.location.href,
        utm_source: params.get('utm_source') ?? '',
        utm_medium: params.get('utm_medium') ?? '',
        utm_campaign: params.get('utm_campaign') ?? '',
        enviado_en: new Date().toISOString(),
    };

    const webhookUrl = getWebhookUrl();
    console.info('[Contacto] Datos enviados a n8n →', webhookUrl.href, body);

    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
        throw new Error(`El Webhook de n8n respondió ${response.status}.`);
    }
};
