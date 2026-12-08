const About = () => {
    return (
        <section id="sobre-mi" className="relative overflow-hidden bg-bg-darker py-40 px-8">
            {/* Decorative Background Elements */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 p3-halftone opacity-[0.10]"></div>
            <div aria-hidden className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-1/3 p3-diag opacity-20"></div>
            <div aria-hidden className="pointer-events-none absolute right-[6%] top-[10%] -z-10 hidden h-24 w-24 bg-p3-blue/10 p3-slab-tl md:block"></div>

            <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-24 lg:grid-cols-2">
                <div className="space-y-10 text-left">
                    <div className="space-y-4">
                        <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-p3-violet-light">
                            <span aria-hidden className="p3-tick"></span>
                            La Base Técnica
                        </span>
                        <h2
                            className="text-5xl uppercase leading-[0.86] tracking-[-0.02em] sm:text-7xl"
                            style={{ fontFamily: 'var(--font-display)' }}
                        >
                            <span className="block text-white" style={{ textShadow: '5px 5px 0 0 var(--p3-blue)' }}>Ingeniería</span>
                            <span className="p3-outline-blue block">End-to-End</span>
                        </h2>
                    </div>
                    <div className="max-w-xl space-y-8 text-lg leading-relaxed text-text-muted">
                        <p>
                            Mi experiencia conecta <span className="font-bold text-white">software, hardware e infraestructura</span>. Diseño la solución, desarrollo frontend y backend, integro sus componentes y la llevo a producción con una visión completa del sistema.
                        </p>
                        <p>
                            He ejercido funciones de <span className="font-bold text-white">arquitectura de software</span> en soluciones de comercio, automatización, Fintech, Agrotech y HR Tech. Con Java, Spring Boot y tecnologías web construyo plataformas mantenibles y orientadas a la operación real. <span className="italic text-secondary-cyan">Primero el problema, luego la arquitectura, siempre el resultado.</span>
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="group relative transition-[filter] duration-300 hover:drop-shadow-[8px_8px_0_var(--p3-blue)]">
                        <div className="p3-card h-full p-10">
                            <span aria-hidden className="mb-4 block h-1 w-10 bg-p3-blue"></span>
                            <h4 className="mb-2 text-3xl uppercase italic leading-[0.9] tracking-[-0.02em] text-white" style={{ fontFamily: 'var(--font-display)' }}>JAVA</h4>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Spring Boot Backend</p>
                        </div>
                    </div>
                    <div className="group relative transition-[filter] duration-300 hover:drop-shadow-[8px_8px_0_var(--p3-violet)]">
                        <div className="p3-card h-full p-10">
                            <span aria-hidden className="mb-4 block h-1 w-10 bg-p3-violet-light"></span>
                            <h4 className="mb-2 text-3xl uppercase italic leading-[0.9] tracking-[-0.02em] text-white" style={{ fontFamily: 'var(--font-display)' }}>ARCHITECT</h4>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Diseño de Soluciones</p>
                        </div>
                    </div>
                    <div className="group relative transition-[filter] duration-300 hover:drop-shadow-[8px_8px_0_var(--p3-blue)]">
                        <div className="p3-card h-full p-10">
                            <span aria-hidden className="mb-4 block h-1 w-10 bg-p3-blue"></span>
                            <h4 className="mb-2 text-3xl uppercase italic leading-[0.9] tracking-[-0.02em] text-white" style={{ fontFamily: 'var(--font-display)' }}>AUTOMATION</h4>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Procesos Digitales</p>
                        </div>
                    </div>
                    <div className="group relative transition-[filter] duration-300 hover:drop-shadow-[8px_8px_0_var(--p3-violet)]">
                        <div className="p3-card h-full p-10">
                            <span aria-hidden className="mb-4 block h-1 w-10 bg-p3-violet-light"></span>
                            <h4 className="mb-2 text-3xl uppercase italic leading-[0.9] tracking-[-0.02em] text-white" style={{ fontFamily: 'var(--font-display)' }}>DEVOPS</h4>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">Despliegue en VPS</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
