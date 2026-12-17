export const FIELD_CLASSES =
    'w-full bg-surface-container-highest border-none p-4 text-on-surface transition-all focus:ring-0 focus:border-b-2 focus:border-primary aria-invalid:border-b-2 aria-invalid:border-error';

export const errorIdFor = (id: string) => `${id}-error`;

/** Atributos de accesibilidad que conectan un control con su mensaje de error. */
export const fieldA11y = (id: string, error?: string) => ({
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorIdFor(id) : undefined,
});
