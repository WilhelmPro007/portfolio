"use client";

/* Diagrama de arquitectura del hero.
   Datos reales: app Expo/React Native con las llaves en el dispositivo,
   API NestJS como orquestador (no custodio), Postgres con solo metadatos
   y dos redes de liquidacion. Es el sistema de la billetera no custodial
   en la que trabajo; el NDA permite describir la arquitectura, no capturarla. */

const ArchDiagram = () => (
    <div className="p3-arch" aria-hidden>
        <svg viewBox="0 0 420 470" role="img">
            {/* ── app movil */}
            <g className="p3-arch__node">
                <rect className="p3-arch__box" x="6" y="10" width="176" height="126" rx="10" />
                <text className="p3-arch__label" x="22" y="38">App móvil</text>
                <text className="p3-arch__sub" x="22" y="56">Expo · React Native</text>
                <g stroke="var(--p3-violet)" strokeWidth="1.6" fill="none">
                    <circle cx="42" cy="88" r="9" />
                    <path d="M42 97 L42 118 M42 110 L52 110 M42 117 L48 117" />
                </g>
                <text className="p3-arch__note" x="64" y="106">llaves en el chip</text>
                <text className="p3-arch__note" x="64" y="120">no salen del equipo</text>
            </g>

            {/* ── frontera de seguridad: vertical, entre dispositivo y backend */}
            <line className="p3-arch__front" x1="196" y1="10" x2="196" y2="460" />
            <text className="p3-arch__note" x="201" y="24" style={{ fontSize: 7.5, letterSpacing: '0.1em' }}>
                frontera
            </text>
            <text className="p3-arch__note" x="201" y="34" style={{ fontSize: 7.5, letterSpacing: '0.1em' }}>
                no custodia
            </text>

            {/* ── link app -> api */}
            <path className="p3-arch__link" d="M182 73 C212 73, 206 118, 236 118" />
            <g className="p3-arch__packet" style={{ ['--dx' as string]: '56px', ['--dy' as string]: '45px' }}>
                <rect x="190" y="69" width="8" height="8" transform="rotate(45 194 73)" />
            </g>

            {/* ── api */}
            <g className="p3-arch__node">
                <path className="p3-arch__box" d="M236 92 L392 92 L404 104 L404 190 L236 190 Z" fill="var(--p3-panel)" />
                <text className="p3-arch__label" x="252" y="120">API</text>
                <text className="p3-arch__sub" x="252" y="138">NestJS · orquestador</text>
                <rect x="252" y="152" width="58" height="6" fill="var(--text-muted)" opacity="0.42" />
                <rect x="252" y="164" width="92" height="6" fill="var(--text-muted)" opacity="0.30" />
                <rect x="252" y="176" width="48" height="6" fill="var(--text-muted)" opacity="0.22" />
            </g>

            {/* ── links api -> datos / cadena */}
            <path className="p3-arch__link p3-arch__link--violet" d="M404 128 C420 128, 380 132, 372 152" />
            <path className="p3-arch__link" d="M404 176 C426 176, 380 246, 366 300" />

            <g className="p3-arch__packet p3-arch__packet--violet" style={{ ['--dx' as string]: '-30px', ['--dy' as string]: '20px' }}>
                <rect x="400" y="124" width="8" height="8" transform="rotate(45 404 128)" />
            </g>
            <g className="p3-arch__packet p3-arch__packet--2" style={{ ['--dx' as string]: '-34px', ['--dy' as string]: '116px' }}>
                <rect x="400" y="172" width="8" height="8" transform="rotate(45 404 176)" />
            </g>

            {/* ── postgres */}
            <g className="p3-arch__node p3-arch__node--accent">
                <rect className="p3-arch__box" x="284" y="12" width="128" height="86" rx="8" />
                <text className="p3-arch__label" x="300" y="40" style={{ fontSize: 10.5 }}>Postgres</text>
                <text className="p3-arch__sub" x="300" y="56" style={{ fontSize: 8.5 }}>Supabase · metadatos</text>
                <line x1="300" y1="68" x2="396" y2="68" stroke="var(--p3-violet-light)" strokeWidth="1" opacity="0.5" />
                <line x1="300" y1="80" x2="378" y2="80" stroke="var(--p3-violet-light)" strokeWidth="1" opacity="0.34" />
            </g>

            {/* ── cadena (conectada) */}
            <g className="p3-arch__node">
                <rect className="p3-arch__box" x="248" y="300" width="150" height="86" rx="8" />
                <text className="p3-arch__label" x="264" y="328" style={{ fontSize: 10.5 }}>Solana · Stellar</text>
                <text className="p3-arch__sub" x="264" y="344" style={{ fontSize: 8.5 }}>liquidación y verificación</text>
                <rect x="264" y="356" width="18" height="11" rx="2" fill="none" stroke="var(--p3-blue)" />
                <rect x="288" y="356" width="18" height="11" rx="2" fill="none" stroke="var(--p3-blue)" opacity="0.6" />
                <rect x="312" y="356" width="18" height="11" rx="2" fill="none" stroke="var(--p3-blue)" opacity="0.35" />
            </g>
        </svg>
    </div>
);

export default ArchDiagram;
