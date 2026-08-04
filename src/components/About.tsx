const About = () => {
    return (
        <section id="sobre-mi" className="py-40 px-8 bg-bg-darker relative overflow-hidden">
            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-blue/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
                <div className="space-y-10 text-left">
                    <div className="space-y-3">
                        <span className="text-secondary-cyan font-bold tracking-[0.4em] uppercase text-xs">La Base Técnica</span>
                        <h2 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none">
                            Ingeniería <br /> <span className="text-secondary-cyan border-text">End-to-End</span>
                        </h2>
                    </div>
                    <div className="space-y-8 text-text-muted text-lg leading-relaxed max-w-xl">
                        <p>
                            Mi experiencia conecta <span className="text-white font-bold">software, hardware e infraestructura</span>. Diseño la solución, desarrollo frontend y backend, integro sus componentes y la llevo a producción con una visión completa del sistema.
                        </p>
                        <p>
                            He ejercido funciones de <span className="text-white font-bold">arquitectura de software</span> en soluciones de comercio, automatización, Fintech, Agrotech y HR Tech. Con Java, Spring Boot y tecnologías web construyo plataformas mantenibles y orientadas a la operación real. <span className="italic text-secondary-cyan">Primero el problema, luego la arquitectura, siempre el resultado.</span>
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="glass-effect p-10 border-l-4 border-primary-blue hover:bg-white/10 transition-colors duration-300">
                        <h4 className="text-3xl font-black uppercase tracking-tighter mb-2 text-white italic">JAVA</h4>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Spring Boot Backend</p>
                    </div>
                    <div className="glass-effect p-10 border-l-4 border-secondary-cyan hover:bg-white/10 transition-colors duration-300">
                        <h4 className="text-3xl font-black uppercase tracking-tighter mb-2 text-white italic">ARCHITECT</h4>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Diseño de Soluciones</p>
                    </div>
                    <div className="glass-effect p-10 border-l-4 border-primary-blue/40 hover:bg-white/10 transition-colors duration-300">
                        <h4 className="text-3xl font-black uppercase tracking-tighter mb-2 text-white italic">AUTOMATION</h4>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Procesos Digitales</p>
                    </div>
                    <div className="glass-effect p-10 border-l-4 border-secondary-cyan/40 hover:bg-white/10 transition-colors duration-300">
                        <h4 className="text-3xl font-black uppercase tracking-tighter mb-2 text-white italic">DEVOPS</h4>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Despliegue en VPS</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
