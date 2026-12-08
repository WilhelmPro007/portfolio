import Link from "next/link";
import ProjectCard from "./ProjectCard";
import PROJECTS from "@/data/projects.json";

const ProjectList = () => {
    return (
        <section id="proyectos" className="relative py-32 px-8 bg-p3-ink">
            <div aria-hidden className="p3-diag pointer-events-none absolute inset-0 opacity-10 -z-10"></div>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 text-left">
                    <div className="space-y-4">
                        <span className="inline-flex items-center gap-3 text-p3-blue font-extrabold tracking-[0.28em] uppercase text-xs">
                            <span className="p3-tick shrink-0" aria-hidden />
                            <span>Portafolio Seleccionado</span>
                        </span>
                        <h2
                            className="text-6xl sm:text-8xl uppercase leading-[0.86] tracking-[-0.02em]"
                            style={{ fontFamily: 'var(--font-display)' }}
                        >
                            Solution <br /> <span className="p3-outline">Vault</span>
                        </h2>
                    </div>
                    <p className="text-text-muted max-w-lg text-lg leading-relaxed italic border-l-2 border-p3-blue pl-6">
                        Arquitectura y desarrollo end-to-end para convertir procesos reales en productos digitales mantenibles.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {PROJECTS.slice(0, 2).map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>

                <div className="mt-16 flex justify-center">
                    <Link href="/proyectos" className="p3-btn">
                        <span>Ver todos los proyectos</span>
                    </Link>
                </div>

                <div className="mt-24 text-center">
                    <p className="text-text-muted uppercase tracking-[0.3em] text-sm font-bold">
                        [ Scroll para ver más fundamentos ]
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ProjectList;
