import { ArrowRight, Clock, GraduationCap, Mail, Quote } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import { contact, whatsappLink } from '../../data/contact';
import React from 'react';

const Contact: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Lógica de envío de formulario aquí
    };

    return (
        <div className="bg-surface text-on-surface">
            <main className="pt-16 md:pt-20">
                <PageHeader title="Contacto" subtitle="Escribinos y te respondemos a la brevedad" />

                {/* Main Content Grid */}
                <section className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">

                        {/* Left: Contact Form */}
                        <div className="space-y-10">
                            <div className="space-y-4">
                                <h2 className="text-h2 text-primary">Escribinos</h2>
                                <div className="h-1 w-20 bg-secondary"></div>
                            </div>
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="contacto-nombre" className="text-sm font-semibold text-on-surface-variant">Nombre completo</label>
                                        <input
                                            id="contacto-nombre"
                                            autoComplete="name"
                                            className="bg-surface-container-highest border-none focus:ring-0 focus:border-b-2 focus:border-primary transition-all p-4 text-on-surface"
                                            placeholder="Ej. Juan Pérez"
                                            type="text"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="contacto-email" className="text-sm font-semibold text-on-surface-variant">Correo electrónico</label>
                                        <input
                                            id="contacto-email"
                                            autoComplete="email"
                                            className="bg-surface-container-highest border-none focus:ring-0 focus:border-b-2 focus:border-primary transition-all p-4 text-on-surface"
                                            placeholder="juanperez@ejemplo.com"
                                            type="email"
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="contacto-asunto" className="text-sm font-semibold text-on-surface-variant">Asunto</label>
                                    <input
                                        id="contacto-asunto"
                                        className="bg-surface-container-highest border-none focus:ring-0 focus:border-b-2 focus:border-primary transition-all p-4 text-on-surface"
                                        placeholder="¿En qué te podemos ayudar?"
                                        type="text"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="contacto-mensaje" className="text-sm font-semibold text-on-surface-variant">Mensaje</label>
                                    <textarea
                                        id="contacto-mensaje"
                                        className="bg-surface-container-highest border-none focus:ring-0 focus:border-b-2 focus:border-primary transition-all p-4 text-on-surface resize-none"
                                        placeholder="Contanos qué estás buscando..."
                                        rows={6}
                                    ></textarea>
                                </div>
                                <button
                                    className="w-full md:w-auto bg-secondary text-on-secondary px-10 py-4 font-bold hover:bg-brand-orange-700 transition-colors flex items-center justify-center gap-3"
                                    type="submit"
                                >
                                    Enviar mensaje
                                    <ArrowRight aria-hidden="true" className="h-5 w-5" />
                                </button>
                            </form>
                        </div>

                        {/* Right: Administrative Details */}
                        <div className="space-y-12 lg:pl-12 lg:border-l border-surface-container-highest">
                            <div className="space-y-8">
                                {[
                                    { Icon: Clock, title: 'Horario de atención', content: 'Lunes a viernes: 08:00 a 21:30\nSábados: 08:00 a 14:00\nDomingos: cerrado' },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-4 md:gap-6 items-start">
                                        <div className="flex-shrink-0 bg-surface-container-low p-4 text-primary">
                                            <item.Icon aria-hidden="true" strokeWidth={1.75} className="h-7 w-7" />
                                        </div>
                                        <div>
                                            <h3 className="text-h3 text-primary mb-1">{item.title}</h3>
                                            <p className="text-on-surface-variant leading-relaxed whitespace-pre-line">{item.content}</p>
                                        </div>
                                    </div>
                                ))}

                                <div className="flex gap-4 md:gap-6 items-start">
                                    <div className="flex-shrink-0 bg-surface-container-low p-4 text-primary">
                                        <Mail aria-hidden="true" strokeWidth={1.75} className="h-7 w-7" />
                                    </div>
                                    <div>
                                        <h3 className="text-h3 text-primary mb-1">Canales directos</h3>
                                        <p className="text-on-surface-variant leading-relaxed break-words"><strong>Email:</strong> {contact.email}</p>
                                        <p className="text-on-surface-variant leading-relaxed">
                                            <strong>WhatsApp:</strong>{' '}
                                            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-secondary">
                                                {contact.whatsappDisplay}
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Visual Accent Card */}
                            <div className="bg-primary-container p-8 md:p-10 relative overflow-hidden">
                                <div className="relative z-10">
                                    <h3 className="text-h3 text-white mb-3">¿Querés saber tu nivel?</h3>
                                    <p className="text-primary-fixed mb-6 leading-relaxed">
                                        Hacé una prueba de diagnóstico gratuita de 15 minutos con nuestros coordinadores académicos.
                                    </p>
                                    <a className="inline-block bg-secondary text-on-secondary px-6 py-3 font-bold hover:bg-brand-orange-700 transition-colors" href="#">
                                        Reservar mi prueba gratis
                                    </a>
                                </div>
                                <GraduationCap aria-hidden="true" strokeWidth={1.25} className="absolute -bottom-8 -right-8 h-40 w-40 text-primary-fixed/10" />
                            </div>
                        </div>
                    </div>
                </section>


                {/* Final CTA */}
                <section className="bg-white py-16 md:py-32 flex flex-col items-center text-center px-6">
                    <Quote aria-hidden="true" className="h-10 w-10 text-secondary mb-6" />
                    <blockquote className="max-w-3xl text-xl md:text-3xl text-on-surface leading-snug mb-6">
                        "La excelencia no es un acto, sino un hábito que se cultiva a través de la comunicación precisa y el rigor intelectual."
                    </blockquote>
                    <cite className="text-eyebrow text-primary not-italic">— El Método Rook</cite>
                </section>
            </main>

        </div>
    );
};

export default Contact;