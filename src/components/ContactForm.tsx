import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { whatsappLink } from '../data/contact';
import { HONEYPOT_FIELD, useContactForm } from '../hooks/useContactForm';
import { CONSENT_TEXT, CONTACT_LIMITS } from '../utils/contactForm';
import { FIELD_CLASSES, errorIdFor, fieldA11y } from '../utils/formField';
import FormField from './FormField';

/** Formulario de contacto: valida en el navegador y envía los datos a n8n. */
const ContactForm = () => {
    const { status, errors, clearError, handleSubmit } = useContactForm();
    const isSending = status === 'sending';

    return (
        <form className="space-y-6" onSubmit={handleSubmit} noValidate aria-busy={isSending}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField id="contacto-nombre" label="Nombre completo" error={errors.name}>
                    <input
                        {...fieldA11y('contacto-nombre', errors.name)}
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={CONTACT_LIMITS.name.max}
                        placeholder="Ej. Juan Pérez"
                        className={FIELD_CLASSES}
                        onInput={() => clearError('name')}
                    />
                </FormField>
                <FormField id="contacto-email" label="Correo electrónico" error={errors.email}>
                    <input
                        {...fieldA11y('contacto-email', errors.email)}
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        maxLength={CONTACT_LIMITS.email.max}
                        placeholder="juanperez@ejemplo.com"
                        className={FIELD_CLASSES}
                        onInput={() => clearError('email')}
                    />
                </FormField>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField id="contacto-telefono" label="WhatsApp" optional error={errors.phone}>
                    <input
                        {...fieldA11y('contacto-telefono', errors.phone)}
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={CONTACT_LIMITS.phone.max}
                        placeholder="Ej. 351 123-4567"
                        className={FIELD_CLASSES}
                        onInput={() => clearError('phone')}
                    />
                </FormField>
                <FormField id="contacto-asunto" label="Asunto" optional error={errors.subject}>
                    <input
                        {...fieldA11y('contacto-asunto', errors.subject)}
                        name="subject"
                        type="text"
                        maxLength={CONTACT_LIMITS.subject.max}
                        placeholder="¿En qué te podemos ayudar?"
                        className={FIELD_CLASSES}
                        onInput={() => clearError('subject')}
                    />
                </FormField>
            </div>
            <FormField id="contacto-mensaje" label="Mensaje" error={errors.message}>
                <textarea
                    {...fieldA11y('contacto-mensaje', errors.message)}
                    name="message"
                    rows={6}
                    required
                    maxLength={CONTACT_LIMITS.message.max}
                    placeholder="Contanos qué estás buscando..."
                    className={`${FIELD_CLASSES} resize-none`}
                    onInput={() => clearError('message')}
                />
            </FormField>

            <div>
                <label htmlFor="contacto-consentimiento" className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-on-surface-variant">
                    <input
                        {...fieldA11y('contacto-consentimiento', errors.consent)}
                        name="consent"
                        type="checkbox"
                        required
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-primary"
                        onChange={() => clearError('consent')}
                    />
                    {/* TODO: enlazar la política de privacidad cuando exista la página. */}
                    <span>{CONSENT_TEXT}</span>
                </label>
                {errors.consent && (
                    <p id={errorIdFor('contacto-consentimiento')} className="mt-2 text-sm font-medium text-error">
                        {errors.consent}
                    </p>
                )}
            </div>

            {/* Campo trampa para bots: oculto para personas y lectores de pantalla. */}
            <div className="hidden" aria-hidden="true">
                <label htmlFor="contacto-website">No completar</label>
                <input id="contacto-website" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <button
                type="submit"
                disabled={isSending}
                className="group/send flex w-full items-center justify-center gap-3 bg-secondary px-10 py-4 font-bold text-on-secondary transition-all duration-300 hover:bg-brand-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70 md:w-auto motion-safe:hover:-translate-y-0.5 hover:shadow-lg"
            >
                {isSending ? 'Enviando…' : 'Enviar mensaje'}
                {isSending ? (
                    <LoaderCircle aria-hidden="true" className="h-5 w-5 motion-safe:animate-spin" />
                ) : (
                    <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover/send:translate-x-1" />
                )}
            </button>

            <div role="status" aria-live="polite">
                {status === 'success' && (
                    <p className="flex items-start gap-3 bg-surface-container-low p-4 text-on-surface">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                        <span>
                            <strong>¡Gracias! Recibimos tu mensaje.</strong> Te respondemos por correo a la brevedad.
                        </span>
                    </p>
                )}
                {status === 'error' && (
                    <p className="bg-surface-container-low p-4 text-on-surface">
                        <strong className="text-error">No pudimos enviar tu mensaje.</strong> Probá de nuevo en un rato o{' '}
                        <a
                            href={whatsappLink('¡Hola! Quise escribirles por el formulario de la web pero no se envió.')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-primary underline underline-offset-4 hover:text-secondary"
                        >
                            escribinos por WhatsApp<span className="sr-only"> (abre WhatsApp)</span>
                        </a>
                        .
                    </p>
                )}
            </div>
        </form>
    );
};

export default ContactForm;
