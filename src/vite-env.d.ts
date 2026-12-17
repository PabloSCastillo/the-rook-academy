/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** URL del Webhook de n8n que recibe el formulario de contacto (POST, JSON). */
    readonly VITE_N8N_CONTACT_WEBHOOK_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
