/**
 * Ilustraciones SVG de marca. Reemplazan fotos de stock: pesan casi nada,
 * escalan sin perder calidad y usan los colores de @theme (src/index.css).
 */
export type IllustrationName = 'conversation' | 'business' | 'exam' | 'video' | 'article';

interface IllustrationProps {
    name: IllustrationName;
    /** Descripción accesible. Si es decorativa, pasar decorative. */
    title?: string;
    decorative?: boolean;
    className?: string;
}

const Conversation = () => (
    <>
        <rect width="400" height="300" className="fill-primary-fixed" />
        <circle cx="340" cy="50" r="70" className="fill-primary/10" />
        <circle cx="40" cy="270" r="60" className="fill-secondary-container/15" />
        {/* Globo inglés */}
        <g className="svg-anim animate-float">
            <path d="M60 70h170a16 16 0 0 1 16 16v60a16 16 0 0 1-16 16H110l-30 26v-26H60a16 16 0 0 1-16-16V86a16 16 0 0 1 16-16z" className="fill-primary" />
            <text x="145" y="128" textAnchor="middle" className="fill-on-primary font-headline text-[34px] font-extrabold">Hello!</text>
        </g>
        {/* Globo español (flota a otro ritmo) */}
        <g className="svg-anim animate-float-slow [animation-delay:-3s]">
            <path d="M170 150h170a16 16 0 0 1 16 16v60a16 16 0 0 1-16 16h-20v26l-30-26H170a16 16 0 0 1-16-16v-60a16 16 0 0 1 16-16z" className="fill-secondary-container" />
            <text x="255" y="208" textAnchor="middle" className="fill-on-secondary-container font-headline text-[34px] font-extrabold">¡Hola!</text>
        </g>
        <circle cx="310" cy="100" r="6" className="fill-highlight" />
        <circle cx="330" cy="120" r="4" className="fill-tertiary" />
    </>
);

const Business = () => (
    <>
        <rect width="400" height="300" className="fill-primary-fixed" />
        <circle cx="330" cy="60" r="80" className="fill-primary/10" />
        <line x1="60" y1="240" x2="340" y2="240" strokeWidth="4" className="stroke-primary" />
        <rect x="80" y="170" width="44" height="70" className="fill-primary-container" />
        <rect x="150" y="135" width="44" height="105" className="fill-primary" />
        <rect x="220" y="100" width="44" height="140" className="fill-secondary-container" />
        <rect x="290" y="60" width="44" height="180" className="fill-tertiary" />
        <polyline points="80,150 160,115 230,85 320,40" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-highlight" />
        <polygon points="320,40 300,42 314,58" className="fill-highlight" />
        <text x="60" y="60" className="fill-primary font-headline text-[22px] font-extrabold">Let's talk business</text>
    </>
);

const Exam = () => (
    <>
        <rect width="400" height="300" className="fill-primary-fixed" />
        <circle cx="60" cy="60" r="70" className="fill-primary/10" />
        <rect x="80" y="50" width="240" height="190" className="fill-surface-container-lowest" />
        <rect x="80" y="50" width="240" height="14" className="fill-primary" />
        <rect x="110" y="90" width="150" height="10" className="fill-primary/70" />
        <rect x="110" y="115" width="180" height="8" className="fill-outline-variant" />
        <rect x="110" y="135" width="160" height="8" className="fill-outline-variant" />
        <rect x="110" y="155" width="120" height="8" className="fill-outline-variant" />
        <text x="110" y="215" className="fill-primary font-headline text-[24px] font-extrabold">B2 → C1</text>
        {/* Sello */}
        <g className="svg-anim animate-float-slow">
            <polygon points="285,195 270,250 290,238 305,255 310,200" className="fill-tertiary" />
            <circle cx="295" cy="190" r="34" className="fill-secondary-container" />
            <polyline points="280,190 292,202 312,178" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="stroke-surface-container-lowest" />
        </g>
    </>
);

const Video = () => (
    <>
        <rect width="400" height="300" className="fill-surface-inverse" />
        <circle cx="350" cy="40" r="90" className="fill-primary/40" />
        <circle cx="40" cy="280" r="70" className="fill-secondary-container/20" />
        <circle cx="200" cy="135" r="44" className="svg-anim fill-secondary-container animate-pulse-ring" />
        <circle cx="200" cy="135" r="44" className="fill-secondary-container" />
        <polygon points="188,113 188,157 224,135" className="fill-surface-container-lowest" />
        <rect x="50" y="240" width="300" height="6" className="fill-on-surface-inverse/20" />
        <rect x="50" y="240" width="120" height="6" className="fill-highlight" />
        <circle cx="170" cy="243" r="8" className="fill-highlight" />
    </>
);

const Article = () => (
    <>
        <rect width="400" height="300" className="fill-primary-fixed" />
        <circle cx="340" cy="250" r="80" className="fill-secondary-container/15" />
        <rect x="110" y="30" width="180" height="240" className="fill-surface-container-lowest" />
        <text x="130" y="95" className="fill-primary font-headline text-[48px] font-extrabold">Aa</text>
        <rect x="130" y="120" width="140" height="8" className="fill-outline-variant" />
        <rect x="130" y="140" width="80" height="12" className="fill-highlight/60" />
        <rect x="130" y="160" width="130" height="8" className="fill-outline-variant" />
        <rect x="130" y="180" width="140" height="8" className="fill-outline-variant" />
        <rect x="130" y="200" width="100" height="8" className="fill-outline-variant" />
        <rect x="130" y="230" width="60" height="10" className="fill-secondary" />
    </>
);


const scenes: Record<IllustrationName, () => React.JSX.Element> = {
    conversation: Conversation,
    business: Business,
    exam: Exam,
    video: Video,
    article: Article,
};

const Illustration = ({ name, title, decorative = false, className = '' }: IllustrationProps) => {
    const Scene = scenes[name];
    return (
        <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            className={`block h-full w-full ${className}`}
            {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': title })}
        >
            {!decorative && title && <title>{title}</title>}
            <Scene />
        </svg>
    );
};

export default Illustration;
