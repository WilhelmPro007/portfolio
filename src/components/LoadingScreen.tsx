"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(containerRef.current, {
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.inOut",
                    onComplete: onComplete,
                });
            },
        });

        gsap.set(logoRef.current, { opacity: 0, y: 30 });
        gsap.set(textRef.current, { opacity: 0 });
        gsap.set(barRef.current, { scaleX: 0, transformOrigin: "left center" });

        tl.to(logoRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
        })
            .to(barRef.current, {
                scaleX: 1,
                duration: 0.9,
                ease: "power3.inOut",
            }, "-=0.6")
            .to(textRef.current, {
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
            }, "-=0.5")
            .to([logoRef.current, textRef.current, barRef.current], {
                opacity: 0,
                y: -24,
                duration: 0.8,
                delay: 1,
                ease: "expo.in",
            });

        return () => {
            tl.kill();
        };
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-p3-ink"
        >
            {/* Halftone weave */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 p3-halftone opacity-20" />

            {/* 45° stripes band */}
            <div
                aria-hidden
                className="pointer-events-none absolute -left-1/4 top-0 -z-10 h-full w-2/3 p3-diag opacity-20"
            />

            {/* Cut-corner slab behind the mark */}
            <div
                aria-hidden
                className="pointer-events-none absolute right-[8%] top-1/2 -z-10 hidden h-40 w-40 -translate-y-1/2 bg-p3-blue/10 p3-slab sm:block"
            />

            <div className="relative flex flex-col items-center gap-6 px-8">
                <div
                    ref={logoRef}
                    className="select-none text-[7rem] uppercase leading-[0.86] tracking-[-0.02em] text-white sm:text-[12rem]"
                    style={{ fontFamily: "var(--font-display)", textShadow: "8px 8px 0 0 var(--p3-blue)" }}
                >
                    WR
                </div>

                {/* Acid-yellow bar */}
                <div ref={barRef} className="h-2 w-24 bg-p3-violet-light sm:w-40" />

                <div
                    ref={textRef}
                    className="select-none text-[0.65rem] font-extrabold uppercase tracking-[0.55em] text-white/60"
                    style={{ fontFamily: "var(--font-body)" }}
                >
                    INICIALIZANDO SISTEMAS
                </div>
            </div>

            {/* Corner ticks */}
            <div aria-hidden className="pointer-events-none absolute left-6 top-6 p3-tick" />
            <div aria-hidden className="pointer-events-none absolute bottom-6 right-6 p3-tick" />
        </div>
    );
};

export default LoadingScreen;
