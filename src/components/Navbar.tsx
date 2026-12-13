"use client";

import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SITE_LINKS } from '@/data/site';

const navLinkClass =
    "relative py-2 hover:text-p3-violet-light after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-0 after:bg-p3-violet-light after:transition-[width] after:duration-150 hover:after:w-full";

const Navbar = () => {
    const navRef = useRef(null);
    const pathname = usePathname();
    const anchor = (hash: string) => (pathname === '/' ? hash : `/${hash}`);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useGSAP(() => {
        gsap.from(navRef.current, {
            y: -20,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.5
        });
    }, { scope: navRef });

    useGSAP(() => {
        if (isMenuOpen) {
            gsap.to(menuRef.current, {
                opacity: 1,
                x: 0,
                duration: 0.5,
                ease: 'power3.out',
                display: 'flex'
            });
        } else {
            gsap.to(menuRef.current, {
                opacity: 0,
                x: 50,
                duration: 0.4,
                ease: 'power3.in',
                onComplete: () => {
                    if (menuRef.current) (menuRef.current as HTMLElement).style.display = 'none';
                }
            });
        }
    }, [isMenuOpen]);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav ref={navRef} className={`fixed top-0 left-0 w-full z-50 border-b border-p3-blue transition-colors duration-300 ${isMenuOpen ? 'bg-p3-ink' : 'bg-p3-ink/90 backdrop-blur-md'}`}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <div className={`flex items-center gap-2 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                    <a
                        href="#"
                        className="text-2xl leading-none tracking-[-0.02em] text-white [text-shadow:4px_4px_0_var(--p3-blue)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                    >
                        WR
                    </a>
                    <a href="#" className="hidden sm:inline-block h-4 w-[1px] bg-p3-line mx-2"></a>
                    <a href="#" className="inline-block text-[0.62rem] sm:text-sm font-semibold tracking-[0.18em] sm:tracking-widest uppercase whitespace-nowrap">Wilhelm Reyes</a>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
                    <Link href={anchor('#proyectos')} className={navLinkClass}>Proyectos</Link>
                    <Link href={anchor('#sobre-mi')} className={navLinkClass}>Sobre mí</Link>
                    <Link href={anchor('#contacto')} className={navLinkClass}>Contacto</Link>
                    <Link href={SITE_LINKS.cv} target="_blank" rel="noopener noreferrer" className="p3-btn">
                        <span>CV</span>
                    </Link>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none z-50"
                >
                    <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                ref={menuRef}
                onClick={toggleMenu}
                className="fixed top-0 left-0 w-screen h-screen bg-p3-ink/98 backdrop-blur-2xl hidden flex-col items-center justify-center space-y-10 z-40"
            >
                <div className="flex flex-col items-center space-y-8 text-lg font-black uppercase tracking-[0.2em]">
                    <Link href={anchor('#proyectos')} className="hover:text-p3-violet-light transition-colors">Proyectos</Link>
                    <Link href={anchor('#sobre-mi')} className="hover:text-p3-violet-light transition-colors">Sobre mí</Link>
                    <Link href={anchor('#contacto')} className="hover:text-p3-violet-light transition-colors">Contacto</Link>
                    <Link href={SITE_LINKS.cv} target="_blank" rel="noopener noreferrer" className="p3-btn-ghost inline-block px-8 py-4 text-xs font-extrabold tracking-[0.18em] uppercase">
                        Descargar CV
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
