"use client";

import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';

interface ProjectProps {
    title: string;
    impact: string;
    description: string;
    tags: string[];
    imageUrl: string;
    githubUrl?: string;
    liveUrl?: string;
}

const ProjectCard = ({ project }: { project: ProjectProps }) => {
    const [isOpen, setIsOpen] = useState(false);
    const contentRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        if (isOpen) {
            // Content animation
            gsap.to(contentRef.current, {
                height: 'auto',
                opacity: 1,
                duration: 0.5,
                ease: 'power2.out'
            });
            // Image focus
            if (imageRef.current) {
                gsap.to(imageRef.current, {
                    opacity: 1,
                    scale: 1.05,
                    duration: 0.3
                });
            }
        } else {
            // Revert content
            gsap.to(contentRef.current, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: 'power2.in'
            });
            // Revert image
            if (imageRef.current) {
                gsap.to(imageRef.current, {
                    opacity: 0.7,
                    scale: 1,
                    duration: 0.3
                });
            }
        }
    }, [isOpen]);

    return (
        <div
            className={`group relative transition-[filter] duration-300 ${isOpen
                ? 'drop-shadow-[8px_8px_0_var(--p3-violet)]'
                : 'hover:drop-shadow-[8px_8px_0_var(--p3-blue)]'
                }`}
        >
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={`p3-card relative flex cursor-pointer flex-col ${isOpen ? 'p3-card-on z-10' : ''}`}
            >
                {/* Project Thumbnail */}
                <div className="relative h-64 w-full overflow-hidden border-b border-p3-line sm:h-80">
                    <Image
                        ref={imageRef}
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className={`object-cover transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}
                    />
                    <div aria-hidden className="pointer-events-none absolute inset-0 p3-halftone opacity-25"></div>
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-p3-panel via-transparent to-transparent opacity-90"></div>
                    <div aria-hidden className="p3-tick absolute right-5 top-5"></div>
                </div>

                <div className="flex flex-grow flex-col space-y-8 p-8 text-left sm:p-10">
                    <div className="flex flex-wrap items-start justify-between gap-6">
                        <h3
                            className={`min-w-[200px] flex-1 text-3xl uppercase leading-[0.86] tracking-[-0.02em] transition-colors sm:text-4xl ${isOpen ? 'text-p3-violet-light' : 'text-white group-hover:text-p3-violet-light'}`}
                            style={{ fontFamily: 'var(--font-display)' }}
                        >
                            {project.title}
                        </h3>
                        <div className="flex shrink-0 gap-4" onClick={(e) => e.stopPropagation()}>
                            {project.githubUrl && (
                                <a href={project.githubUrl} target="_blank" className="p-2 text-text-muted transition-colors hover:text-white" aria-label="GitHub">
                                    <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                </a>
                            )}
                            {project.liveUrl && (
                                <a href={project.liveUrl} target="_blank" className="p-2 text-text-muted transition-colors hover:text-p3-blue" aria-label="Demo">
                                    <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                </a>
                            )}
                        </div>
                    </div>

                    <p className="text-lg leading-relaxed text-text-muted sm:text-xl">
                        {project.impact}
                    </p>

                    <div className="flex flex-wrap gap-3 sm:gap-4">
                        {project.tags.map(tag => (
                            <span key={tag} className="border border-p3-line px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition-colors duration-200 hover:border-p3-magenta hover:text-p3-magenta sm:text-sm">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div ref={contentRef} className="h-0 overflow-hidden opacity-0">
                        <div className={`mt-4 border bg-p3-panel p-8 p3-slab transition-colors duration-300 sm:p-10 ${isOpen ? 'border-p3-violet-light' : 'border-p3-line'}`}>
                            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-p3-violet-light sm:text-sm">Solución & Impacto</h4>
                            <p className="text-lg font-light leading-relaxed text-white sm:text-2xl">
                                {project.description}
                            </p>
                        </div>
                    </div>

                    {!isOpen && (
                        <div
                            className="mt-auto w-full border-t border-p3-line pt-6 text-center text-xs font-bold uppercase tracking-[0.5em] text-white/60 transition-colors duration-300 group-hover:text-p3-violet-light sm:text-sm"
                        >
                            Explorar Proyecto [ + ]
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
