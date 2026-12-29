import { MessageCircle } from 'lucide-react';
import { delay } from '../utils/animation';
import { whatsappLink } from '../data/contact';
import Illustration from './illustrations/Illustration';

const CourseCTA = () => {
    return (
        <section className="bg-surface-container-low overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
                <div className="lg:w-1/2" data-reveal>
                    <h2 className="text-h2 text-primary mb-5">
                        ¿No sabés qué programa es el ideal para vos?
                    </h2>
                    <p className="text-lead text-on-surface-variant mb-8 md:mb-10">
                        Contanos para qué querés aprender inglés, hacé nuestra nivelación y compartinos qué días y horarios tenés disponibles. Te ayudamos a encontrar la propuesta que mejor se adapta a tus objetivos y te compartimos toda la información que necesitás.
                    </p>
                    <a
                        href={whatsappLink('¡Hola! Quiero que me ayuden a elegir el curso ideal para mí.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 bg-secondary text-on-secondary px-8 py-4 font-bold transition-all duration-300 hover:bg-brand-orange-700 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    >
                        <MessageCircle aria-hidden="true" className="h-5 w-5" />
                        Escribinos por WhatsApp
                        <span className="sr-only"> (abre WhatsApp)</span>
                    </a>
                </div>
                <div className="w-full lg:w-1/2 relative" data-reveal="scale" style={delay(200)}>
                    <div aria-hidden="true" className="hidden md:block absolute -top-12 -left-12 w-64 h-64 bg-primary/10 -z-10"></div>
                    <div className="w-full aspect-[4/3] shadow-2xl">
                        <Illustration name="conversation" decorative />
                    </div>
                </div>
            </div>
            <div aria-hidden="true" className="hidden lg:block absolute bottom-0 right-0 w-1/4 h-1/2 bg-surface-container-highest/50 translate-x-1/4 translate-y-1/4 -rotate-12"></div>
        </section>
    );
};

export default CourseCTA;