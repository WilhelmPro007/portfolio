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
        <section ref={containerRef} className="relative flex min-h-[100vh] flex-col justify-center overflow-hidden bg-p3-ink px-6 sm:px-8">
            {/* Halftone weave */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 p3-halftone opacity-[0.12]" />

            {/* 45° stripes on the right */}
            <div aria-hidden className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-1/3 p3-diag opacity-20" />

            {/* Cut-corner blocks */}
            <div aria-hidden className="pointer-events-none absolute right-[6%] top-[12%] -z-10 hidden h-24 w-24 bg-p3-blue/10 p3-slab md:block" />
            <div aria-hidden className="pointer-events-none absolute bottom-[8%] right-[14%] -z-10 hidden h-16 w-16 bg-p3-violet/20 p3-slab-tl md:block" />

            <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-center lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-12">
                <div className="max-w-4xl space-y-6">
                    {/* Sticker label */}
                    <span
                        className="p3-sticker p3-sticker--violet select-none"
                        style={{ fontFamily: "var(--font-body)" }}
                    >
                        Java · Spring Boot · Arquitectura de Software
                    </span>

                    {/* Giant Anton title */}
                    <h1
                        ref={titleRef}
                        className="text-[4.5rem] uppercase leading-[0.86] tracking-[-0.02em] sm:text-[8rem] lg:text-[10rem]"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        <span className="block text-white" style={{ textShadow: "6px 6px 0 0 var(--p3-blue)" }}>
                            Wilhelm
                        </span>
                        <span className="p3-outline block">Reyes</span>
                    </h1>

                    {/* Hairline separator */}
                    <div className="h-px w-full max-w-2xl bg-p3-blue/60" />

                    <p
                        ref={subtitleRef}
                        className="max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg"
                        style={{ fontFamily: "var(--font-body)" }}
                    >
                        <span className="text-white font-bold italic">Java Fullstack Developer & Software Architect</span>
                        <span className="mx-2">—</span>
                        diseño y construyo soluciones completas, desde la arquitectura y el código hasta la automatización y el despliegue en VPS.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 pt-4">
                        <a href="#proyectos" className="p3-btn">
                            <span>Ver Proyectos</span>
                        </a>
                        <a
                            href={SITE_LINKS.cv}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p3-btn p3-btn-ghost"
                        >
                            <span>Descargar CV</span>
                        </a>
                    </div>
                </div>

                {/* Shard 3D — decorativo, CSS puro */}
                <div aria-hidden className="p3-shard-stage relative hidden h-[460px] w-full lg:block">
                    <div className="p3-shard-ring" />
                    <div className="p3-shard">
                        <div className="p3-shard__face p3-shard__face--f p3-shard__face--lit" />
                        <div className="p3-shard__face p3-shard__face--b" />
                        <div className="p3-shard__face p3-shard__face--r" />
                        <div className="p3-shard__face p3-shard__face--l p3-shard__face--lit" />
                        <div className="p3-shard__face p3-shard__face--t" />
                        <div className="p3-shard__face p3-shard__face--d" />
                    </div>
                </div>
            </div>

            {/* Corner tick */}
            <div aria-hidden className="pointer-events-none absolute right-6 bottom-6 p3-tick" />
        </section>
    );
};

export default Hero;
