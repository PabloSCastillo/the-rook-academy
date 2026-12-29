import type { Teacher } from '../../data/teachers';

interface TeacherCardProps {
    teacher: Teacher;
}

/** Medida en la que se muestra la foto (cuadrada, recortada en círculo). */
const PHOTO_SIZE = 144;

/** Silueta que ocupa el lugar de la foto hasta que el profesor la envíe. */
const PhotoPlaceholder = () => (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="block h-full w-full bg-primary-fixed">
        <circle cx="50" cy="40" r="18" className="fill-primary/25" />
        <path d="M14 100c0-22 16-36 36-36s36 14 36 36z" className="fill-primary/25" />
    </svg>
);

const TeacherCard = ({ teacher }: TeacherCardProps) => {
    const { name, role, bio, specialties, photo } = teacher;

    return (
        <article className="group flex h-full flex-col items-center border border-outline-variant/30 bg-surface-container-lowest px-5 py-7 text-center transition-all duration-500 md:px-6 md:py-8 md:hover:-translate-y-1 md:hover:shadow-xl md:hover:shadow-primary/10">
            {/* Anillo con el degradé de la marca alrededor de la foto redonda. */}
            <div className="rounded-full bg-brand-gradient p-1 transition-transform duration-500 motion-safe:group-hover:scale-105">
                <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-surface-container-lowest md:h-36 md:w-36">
                    {photo ? (
                        <img
                            src={photo}
                            alt={`Foto de ${name}`}
                            width={PHOTO_SIZE}
                            height={PHOTO_SIZE}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <PhotoPlaceholder />
                    )}
                </div>
            </div>
            {!photo && import.meta.env.DEV && (
                <span className="mt-2 text-xs text-on-surface-variant">Foto pendiente · 600×600 px</span>
            )}

            <h3 className="text-h3 mt-5 text-on-surface">{name}</h3>
            <p className="text-eyebrow mt-1 text-secondary">{role}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-on-surface-variant">{bio}</p>
            {specialties.length > 0 && (
                <ul className="mt-auto flex flex-wrap justify-center gap-2 pt-5" aria-label="Especialidades">
                    {specialties.map((specialty) => (
                        <li key={specialty} className="rounded-full bg-primary-fixed px-3 py-1 text-xs font-bold text-on-primary-fixed">
                            {specialty}
                        </li>
                    ))}
                </ul>
            )}
        </article>
    );
};

export default TeacherCard;
