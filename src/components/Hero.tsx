"use client";

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { SITE_LINKS } from '@/data/site';

const Hero = ({ isLoading }: { isLoading?: boolean }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        if (isLoading) return;

        const tl = gsap.timeline();

        tl.from(titleRef.current, {
            x: -50,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        })
            .from(subtitleRef.current, {
                y: 20,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            }, "-=0.8");
    }, { scope: containerRef, dependencies: [isLoading] });

    return (
        <section ref={containerRef} className="relative min-h-[100vh] flex flex-col justify-center items-center px-8 overflow-hidden">
            {/* Fondo Decorativo Estilo Persona */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full -z-10 opacity-20 hidden md:block">
                <div className="absolute inset-0 bg-gradient-to-l from-primary-blue/30 to-transparent"></div>
                <div className="absolute top-1/4 right-10 w-40 h-40 border-2 border-primary-blue/20 rotate-45 animate-pulse"></div>
            </div>

            <div className="max-w-7xl w-full flex flex-col justify-center items-start">
                <div className="max-w-4xl space-y-4">
                    <span className="text-primary-blue font-bold tracking-[0.3em] uppercase text-sm inline-block animate-reveal">
                        Java · Spring Boot · Arquitectura de Software
                    </span>

                    <h1 ref={titleRef} className="text-6xl sm:text-8xl font-black tracking-tighter leading-none uppercase">
                        Wilhelm <br />
                        <span className="text-transparent border-text stroke-white" style={{ WebkitTextStroke: '1px white' }}>Reyes</span>
                    </h1>

                    <p ref={subtitleRef} className="text-lg sm:text-2xl text-text-muted max-w-2xl leading-relaxed">
                        <span className="text-white font-bold italic">Java Fullstack Developer & Software Architect</span>
                        <span className="mx-2">—</span>
                        diseño y construyo soluciones completas, desde la arquitectura y el código hasta la automatización y el despliegue en VPS.
                    </p>

                    <div className="pt-8 flex gap-4">
                        <a
                            href="#proyectos"
                            className="px-8 py-4 bg-primary-blue font-bold uppercase tracking-widest text-xs rounded-sm hover:-translate-y-1 transition-transform duration-300 blue-glow"
                        >
                            Ver Proyectos
                        </a>
                        <a
                            href={SITE_LINKS.cv}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 border border-white/20 font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-white/5 transition-all duration-300 text-center"
                        >
                            Descargar CV
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
