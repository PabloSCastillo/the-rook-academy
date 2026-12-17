import SocialIcon from './SocialIcon';
import { socialLinks } from '../data/contact';

interface SocialLinksProps {
    /** "icons": solo íconos (pie de página). "list": ícono + nombre de usuario (página de contacto). */
    variant?: 'icons' | 'list';
}

/** Links a las redes sociales oficiales. Abren en una pestaña nueva. */
const SocialLinks = ({ variant = 'icons' }: SocialLinksProps) => {
    if (variant === 'list') {
        return (
            <ul className="space-y-2">
                {socialLinks.map(({ network, label, handle, url }) => (
                    <li key={network}>
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex min-h-11 items-center gap-3 text-on-surface-variant transition-colors hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            <SocialIcon network={network} className="h-5 w-5 text-primary transition-colors group-hover:text-secondary" />
                            <span>
                                <strong>{label}:</strong> {handle}
                            </span>
                            <span className="sr-only"> (abre en una pestaña nueva)</span>
                        </a>
                    </li>
                ))}
            </ul>
        );
    }

    return (
        <ul className="flex gap-3">
            {socialLinks.map(({ network, label, url }) => (
                <li key={network}>
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Seguinos en ${label} (abre en una pestaña nueva)`}
                        className="flex h-11 w-11 items-center justify-center bg-surface-container-low text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        <SocialIcon network={network} className="h-5 w-5" />
                    </a>
                </li>
            ))}
        </ul>
    );
};

export default SocialLinks;
