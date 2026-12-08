"use client";

import { SITE_LINKS } from '@/data/site';
import { usePathname } from 'next/navigation';

const Footer = () => {
    const pathname = usePathname();
    const anchor = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

    return (
        <footer id="contacto" className="relative py-24 px-8 bg-p3-ink border-t border-p3-line overflow-hidden">
            <div aria-hidden className="p3-halftone pointer-events-none absolute inset-0 opacity-20 -z-10"></div>
            <div className="max-w-7xl mx-auto">
                <div className="p3-slab bg-p3-panel border border-p3-line px-8 py-12 md:px-12">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                        <div className="text-left space-y-4">
                            <span
                                className="block text-4xl leading-[0.86] tracking-[-0.02em] uppercase text-white [text-shadow:4px_4px_0_var(--p3-blue)]"
                                style={{ fontFamily: 'var(--font-display)' }}
                            >
                                WR
                            </span>
                            <p className="text-xs text-text-muted tracking-widest uppercase font-bold max-w-xs">
                                Wilhelm Reyes — Diseñando el futuro desde la ingeniería de sistemas.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-16 w-full md:w-auto">
                            <div className="space-y-6">
                                <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b-2 border-p3-violet-light pb-2">Navegación</h4>
                                <div className="flex flex-col gap-3 text-xs text-text-muted uppercase font-bold tracking-widest">
                                    <a href={anchor('#proyectos')} className="hover:text-p3-violet-light transition-colors">Proyectos</a>
                                    <a href={anchor('#sobre-mi')} className="hover:text-p3-violet-light transition-colors">Sobre mí</a>
                                    <a href={SITE_LINKS.cv} target="_blank" rel="noopener noreferrer" className="hover:text-p3-violet-light transition-colors">Descargar CV</a>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b-2 border-p3-blue pb-2">Conectemos</h4>
                                <p className="text-xs text-text-muted uppercase font-bold tracking-widest leading-loose">
                                    Managua, Nicaragua<br />
                                    <span className="text-white hover:text-p3-violet-light transition-colors cursor-pointer text-wrap break-all sm:break-normal">wilhelmreyes0303@gmail.com</span>
                                </p>
                                <div className="flex gap-4 pt-2">
                                    <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">GitHub</a>
                                    <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">LinkedIn</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
