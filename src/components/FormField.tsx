import type { ReactNode } from 'react';
import { errorIdFor } from '../utils/formField';

interface FormFieldProps {
    id: string;
    label: string;
    error?: string;
    optional?: boolean;
    children: ReactNode;
}

/** Envoltorio de un campo: label asociado, el control y el mensaje de error. */
const FormField = ({ id, label, error, optional, children }: FormFieldProps) => (
    <div className="flex flex-col gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-on-surface-variant">
            {label}
            {optional && <span className="font-normal"> (opcional)</span>}
        </label>
        {children}
        {error && (
            <p id={errorIdFor(id)} className="text-sm font-medium text-error">
                {error}
            </p>
        )}
    </div>
);

export default FormField;
