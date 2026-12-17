import type { Teacher } from '../../data/teachers';

interface TeacherCardProps {
    teacher: Teacher;
}

/** Silueta que ocupa el lugar de la foto hasta que el profesor la envíe. */
const PhotoPlaceholder = () => (
    <div className="relative h-full w-full bg-primary-fixed transition-transform duration-700 group-hover:scale-105">
        <svg viewBox="0 0 400 500" aria-hidden="true" className="block h-full w-full">
            <circle cx="200" cy="190" r="80" className="fill-primary/25" />
            <path d="M60 500c0-90 63-150 140-150s140 60 140 150z" className="fill-primary/25" />
        </svg>
        {import.meta.env.DEV && (
            <span className="text-eyebrow absolute inset-x-0 bottom-3 text-center text-[10px] text-on-primary-fixed">
                Foto pendiente · 800×1000 px
            </span>
        )}
    </div>
);

const TeacherCard = ({ teacher }: TeacherCardProps) => {
    const { name, role, bio, specialties, photo } = teacher;

    return (
        <article className="group flex h-full flex-col bg-surface-container-lowest border border-outline-variant/30 transition-all duration-500 md:hover:-translate-y-2 md:hover:shadow-2xl md:hover:shadow-primary/15">
            <div className="relative aspect-[4/5] overflow-hidden">
                {photo ? (
                    <img
                        src={photo}
                        alt={`Foto de ${name}`}
                        width={800}
                        height={1000}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <PhotoPlaceholder />
                )}
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"></div>
            </div>
            <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-h3 text-on-surface">{name}</h3>
                <p className="text-eyebrow mt-1 text-secondary">{role}</p>
                <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">{bio}</p>
                {specialties.length > 0 && (
                    <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Especialidades">
                        {specialties.map((specialty) => (
                            <li key={specialty} className="bg-primary-fixed px-3 py-1 text-xs font-bold text-on-primary-fixed">
                                {specialty}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
};

export default TeacherCard;
