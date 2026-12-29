import { AtSign, Clock, GraduationCap, Mail, Quote } from 'lucide-react';
import ContactForm from '../../components/ContactForm';
import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import SocialLinks from '../../components/SocialLinks';
import { contact, whatsappLink } from '../../data/contact';
import { delay } from '../../utils/animation';
import React from 'react';

const Contact: React.FC = () => {
    return (
        <div className="bg-surface text-on-surface">
            <main className="pt-26 md:pt-30">
                <Seo
                    title="Contacto"
                    description="Escribinos por WhatsApp o completá el formulario: te ayudamos a elegir tu curso de inglés online y a reservar tu clase de prueba gratis."
                />
                <PageHeader title="Contacto" subtitle="¿Tenés alguna consulta? Escribinos y nos ponemos en contacto con vos" />

                {/* Main Content Grid */}
                <section className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">

                        {/* Left: Contact Form */}
                        <div id="formulario" className="scroll-mt-32 space-y-10" data-reveal>
                            <div className="space-y-4">
                                <h2 className="text-h2 text-primary">Escribinos</h2>
                                <div className="h-1 w-20 bg-secondary"></div>
                            </div>
                            <ContactForm />
                        </div>

                        {/* Right: Administrative Details */}
                        <div className="space-y-12 lg:pl-12 lg:border-l border-surface-container-highest" data-reveal style={delay(150)}>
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

                                <div className="flex gap-4 md:gap-6 items-start">
                                    <div className="flex-shrink-0 bg-surface-container-low p-4 text-primary">
                                        <AtSign aria-hidden="true" strokeWidth={1.75} className="h-7 w-7" />
                                    </div>
                                    <div>
                                        <h3 className="text-h3 text-primary mb-1">Seguinos en redes</h3>
                                        <SocialLinks variant="list" />
                                    </div>
                                </div>
                            </div>

                            {/* Visual Accent Card */}
                            <div className="group bg-primary-container p-8 md:p-10 relative overflow-hidden">
                                <div className="relative z-10">
                                    <h3 className="text-h3 text-white mb-3">¿Querés saber tu nivel?</h3>
                                    <p className="text-primary-fixed mb-6 leading-relaxed">
                                        Hacé una prueba de diagnóstico gratuita de 15 minutos con nuestros coordinadores académicos.
                                    </p>
                                    <a className="inline-block bg-secondary text-on-secondary px-6 py-3 font-bold hover:bg-brand-orange-700 transition-colors" href="#">
                                        Reservar mi prueba gratis
                                    </a>
                                </div>
                                <GraduationCap aria-hidden="true" strokeWidth={1.25} className="absolute -bottom-8 -right-8 h-40 w-40 text-primary-fixed/10 transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-110" />
                            </div>
                        </div>
                    </div>
                </section>


                {/* Final CTA */}
                <section className="bg-white py-16 md:py-32 flex flex-col items-center text-center px-6">
                    <Quote aria-hidden="true" data-reveal="scale" className="h-10 w-10 text-secondary mb-6" />
                    <blockquote data-reveal style={delay(100)} className="max-w-3xl text-xl md:text-3xl text-on-surface leading-snug mb-6">
                        "Cada palabra cuenta. Cada conversación suma. Cada paso te acerca a tu objetivo."
                    </blockquote>
                    <cite data-reveal="fade" style={delay(300)} className="text-eyebrow text-primary not-italic">— El Método Rook</cite>
                </section>
            </main>

        </div>
    );
};

export default Contact;