import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import PROJECTS from "@/data/projects.json";

export const metadata: Metadata = {
    title: "Proyectos | Wilhelm Reyes",
    description:
        "Portafolio completo de Wilhelm Reyes: arquitectura de software y desarrollo fullstack de productos digitales, desde el diseño de la solución hasta el despliegue.",
};

export default function ProyectosPage() {
    return (
        <main className="min-h-screen bg-p3-ink">
            <Navbar />
            <section className="relative pt-40 pb-32 px-8 bg-p3-ink">
                <div aria-hidden className="p3-diag pointer-events-none absolute inset-0 opacity-10 -z-10"></div>
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <Link
                            href="/"
                            className="inline-flex items-center text-xs font-bold uppercase tracking-[0.28em] text-text-muted hover:text-p3-violet-light transition-colors"
                        >
                            ← Volver al inicio
                        </Link>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 text-left">
                        <div className="space-y-4">
                            <span className="inline-flex items-center gap-3 text-p3-blue font-extrabold tracking-[0.28em] uppercase text-xs">
                                <span className="p3-tick shrink-0" aria-hidden />
                                <span>Portafolio Completo</span>
                            </span>
                            <h1
                                className="text-6xl sm:text-8xl uppercase leading-[0.86] tracking-[-0.02em]"
                                style={{ fontFamily: 'var(--font-display)' }}
                            >
                                Todos los <br /> <span className="p3-outline">Proyectos</span>
                            </h1>
                        </div>
                        <p className="text-text-muted max-w-lg text-lg leading-relaxed italic border-l-2 border-p3-blue pl-6">
                            Arquitectura y desarrollo end-to-end para convertir procesos reales en productos digitales mantenibles.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                        {PROJECTS.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
