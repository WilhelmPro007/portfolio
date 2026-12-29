"use client";

import type { CSSProperties } from "react";

/* Escena isometrica del hero: la arquitectura real del sistema, en el lenguaje
   de alambre isometrico de la referencia (rasa.com/mantle). Un solo objeto en
   color —la API orquestadora—, retícula en perspectiva, etiquetas ancladas y
   flujo animado con CSS. Cero JavaScript anadido, cero dependencias.
   El acuerdo de confidencialidad permite describir la arquitectura, no capturar
   el producto. */

const ArchDiagram = () => (
    <div className="p3-iso" aria-hidden>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 452" role="img" aria-label="Arquitectura del sistema">
        <defs>
          <radialGradient id="gg" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1"/>
            <stop offset="52%" stopColor="#fff" stopOpacity="0.5"/>
            <stop offset="100%" stopColor="#fff" stopOpacity="0"/>
          </radialGradient>
          <mask id="gm" maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="452">
            <rect width="560" height="452" fill="url(#gg)"/>
          </mask>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.28"/>
            <stop offset="55%" stopColor="#6A0DAD" stopOpacity="0.10"/>
            <stop offset="100%" stopColor="#6A0DAD" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="280.0" cy="163.0" r="128" fill="url(#halo)"/>
        <g mask="url(#gm)" className="iso-grid">
        <path className="iso-grid__line" d="M280.0 -110.0 L-344.0 202.0"/>
        <path className="iso-grid__line" d="M319.0 -90.5 L-305.0 221.5"/>
        <path className="iso-grid__line" d="M358.0 -71.0 L-266.0 241.0"/>
        <path className="iso-grid__line" d="M397.0 -51.5 L-227.0 260.5"/>
        <path className="iso-grid__line" d="M436.0 -32.0 L-188.0 280.0"/>
        <path className="iso-grid__line" d="M475.0 -12.5 L-149.0 299.5"/>
        <path className="iso-grid__line" d="M514.0 7.0 L-110.0 319.0"/>
        <path className="iso-grid__line" d="M553.0 26.5 L-71.0 338.5"/>
        <path className="iso-grid__line" d="M592.0 46.0 L-32.0 358.0"/>
        <path className="iso-grid__line" d="M631.0 65.5 L7.0 377.5"/>
        <path className="iso-grid__line" d="M670.0 85.0 L46.0 397.0"/>
        <path className="iso-grid__line" d="M709.0 104.5 L85.0 416.5"/>
        <path className="iso-grid__line" d="M748.0 124.0 L124.0 436.0"/>
        <path className="iso-grid__line" d="M787.0 143.5 L163.0 455.5"/>
        <path className="iso-grid__line" d="M826.0 163.0 L202.0 475.0"/>
        <path className="iso-grid__line" d="M865.0 182.5 L241.0 494.5"/>
        <path className="iso-grid__line" d="M904.0 202.0 L280.0 514.0"/>
        <path className="iso-grid__line" d="M280.0 -110.0 L904.0 202.0"/>
        <path className="iso-grid__line" d="M241.0 -90.5 L865.0 221.5"/>
        <path className="iso-grid__line" d="M202.0 -71.0 L826.0 241.0"/>
        <path className="iso-grid__line" d="M163.0 -51.5 L787.0 260.5"/>
        <path className="iso-grid__line" d="M124.0 -32.0 L748.0 280.0"/>
        <path className="iso-grid__line" d="M85.0 -12.5 L709.0 299.5"/>
        <path className="iso-grid__line" d="M46.0 7.0 L670.0 319.0"/>
        <path className="iso-grid__line" d="M7.0 26.5 L631.0 338.5"/>
        <path className="iso-grid__line" d="M-32.0 46.0 L592.0 358.0"/>
        <path className="iso-grid__line" d="M-71.0 65.5 L553.0 377.5"/>
        <path className="iso-grid__line" d="M-110.0 85.0 L514.0 397.0"/>
        <path className="iso-grid__line" d="M-149.0 104.5 L475.0 416.5"/>
        <path className="iso-grid__line" d="M-188.0 124.0 L436.0 436.0"/>
        <path className="iso-grid__line" d="M-227.0 143.5 L397.0 455.5"/>
        <path className="iso-grid__line" d="M-266.0 163.0 L358.0 475.0"/>
        <path className="iso-grid__line" d="M-305.0 182.5 L319.0 494.5"/>
        <path className="iso-grid__line" d="M-344.0 202.0 L280.0 514.0"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M299.5 -100.2 L-324.5 211.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M338.5 -80.8 L-285.5 231.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M377.5 -61.2 L-246.5 250.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M416.5 -41.8 L-207.5 270.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M455.5 -22.2 L-168.5 289.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M494.5 -2.8 L-129.5 309.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M533.5 16.8 L-90.5 328.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M572.5 36.2 L-51.5 348.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M611.5 55.8 L-12.5 367.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M650.5 75.2 L26.5 387.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M689.5 94.8 L65.5 406.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M728.5 114.2 L104.5 426.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M767.5 133.8 L143.5 445.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M806.5 153.2 L182.5 465.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M845.5 172.8 L221.5 484.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M884.5 192.2 L260.5 504.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M923.5 211.8 L299.5 523.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M260.5 -100.2 L884.5 211.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M221.5 -80.8 L845.5 231.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M182.5 -61.2 L806.5 250.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M143.5 -41.8 L767.5 270.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M104.5 -22.2 L728.5 289.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M65.5 -2.8 L689.5 309.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M26.5 16.8 L650.5 328.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-12.5 36.2 L611.5 348.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-51.5 55.8 L572.5 367.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-90.5 75.2 L533.5 387.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-129.5 94.8 L494.5 406.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-168.5 114.2 L455.5 426.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-207.5 133.8 L416.5 445.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-246.5 153.2 L377.5 465.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-285.5 172.8 L338.5 484.8"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-324.5 192.2 L299.5 504.2"/>
        <path className="iso-grid__line iso-grid__line--minor" d="M-363.5 211.8 L260.5 523.8"/>
        </g>
        <path className="iso-shadow" d="M346.3 235.2 L326.9 242.6 L304.3 247.3 L280.0 248.9 L255.7 247.3 L233.1 242.6 L213.7 235.2 L198.8 225.4 L189.4 214.1 L186.2 202.0 L189.4 189.9 L198.8 178.6 L213.7 168.9 L233.1 161.4 L255.7 156.7 L280.0 155.1 L304.3 156.7 L326.9 161.4 L346.3 168.8 L361.2 178.6 L370.6 189.9 L373.8 202.0 L370.6 214.1 L361.2 225.4 Z"/>
        <path className="iso-wire--accent" d="M280.0 85.0 L358.0 124.0 L280.0 163.0 L202.0 124.0 Z"/>
        <path className="iso-wire--accent" d="M280.0 85.0 L280.0 163.0"/>
        <path className="iso-wire--accent" d="M358.0 124.0 L358.0 202.0"/>
        <path className="iso-wire--accent" d="M280.0 163.0 L280.0 241.0"/>
        <path className="iso-wire--accent" d="M202.0 124.0 L202.0 202.0"/>
        <path className="iso-wire--accent" d="M202.0 202.0 L280.0 241.0"/>
        <path className="iso-wire--accent" d="M280.0 241.0 L358.0 202.0"/>
        <path className="iso-wire--hidden" d="M280.0 163.0 L358.0 202.0"/>
        <path className="iso-wire--hidden" d="M280.0 163.0 L202.0 202.0"/>
        <path className="iso-shadow" d="M132.8 167.4 L125.6 170.1 L117.3 171.8 L108.4 172.4 L99.5 171.8 L91.2 170.1 L84.0 167.4 L78.5 163.8 L75.1 159.7 L73.9 155.2 L75.1 150.7 L78.5 146.6 L84.0 143.0 L91.2 140.3 L99.5 138.6 L108.4 138.0 L117.3 138.6 L125.6 140.3 L132.8 143.0 L138.3 146.6 L141.7 150.7 L142.9 155.2 L141.7 159.7 L138.3 163.8 Z"/>
        <path className="iso-wire" d="M127.9 125.9 L121.6 128.3 L114.3 129.7 L106.4 130.0 L98.8 129.1 L91.9 127.2 L86.3 124.5 L82.6 121.0 L80.9 117.2 L81.5 113.3 L84.2 109.6 L88.9 106.5 L95.2 104.1 L102.5 102.7 L110.4 102.4 L118.0 103.3 L124.9 105.2 L130.5 107.9 L134.2 111.4 L135.9 115.2 L135.3 119.1 L132.6 122.8 Z"/>
        <path className="iso-wire--hidden" d="M88.9 145.5 L95.2 143.1 L102.5 141.7 L110.4 141.4 L118.0 142.3 L124.9 144.2 L130.5 146.9 L134.2 150.4 L135.9 154.2 L135.3 158.1 L132.6 161.8 L127.9 164.9"/>
        <path className="iso-wire" d="M127.9 164.9 L121.6 167.3 L114.3 168.7 L106.4 169.0 L98.8 168.1 L91.9 166.2 L86.3 163.5 L82.6 160.0 L80.9 156.2 L81.5 152.3 L84.2 148.6 L88.9 145.5"/>
        <path className="iso-wire" d="M127.9 125.9 L127.9 164.9"/>
        <path className="iso-wire" d="M91.9 127.2 L91.9 166.2"/>
        <path className="iso-wire--hidden" d="M88.9 106.5 L88.9 145.5"/>
        <path className="iso-wire--hidden" d="M124.9 105.2 L124.9 144.2"/>
        <path className="iso-shadow" d="M128.9 132.3 L121.7 135.0 L113.4 136.7 L104.5 137.3 L95.6 136.7 L87.3 135.0 L80.1 132.3 L74.6 128.7 L71.2 124.6 L70.0 120.1 L71.2 115.6 L74.6 111.5 L80.1 107.9 L87.3 105.2 L95.6 103.5 L104.5 102.9 L113.4 103.5 L121.7 105.2 L128.9 107.9 L134.4 111.5 L137.8 115.6 L139.0 120.1 L137.8 124.6 L134.4 128.7 Z"/>
        <path className="iso-wire" d="M124.0 101.8 L117.7 104.1 L110.4 105.5 L102.5 105.8 L94.9 104.9 L88.0 103.1 L82.4 100.3 L78.7 96.8 L77.0 93.0 L77.6 89.1 L80.3 85.4 L85.0 82.3 L91.3 79.9 L98.6 78.5 L106.5 78.3 L114.1 79.1 L121.0 81.0 L126.6 83.8 L130.3 87.2 L132.0 91.0 L131.4 95.0 L128.7 98.6 Z"/>
        <path className="iso-wire--hidden" d="M85.0 110.4 L91.3 108.0 L98.6 106.6 L106.5 106.3 L114.1 107.2 L121.0 109.1 L126.6 111.8 L130.3 115.3 L132.0 119.1 L131.4 123.0 L128.7 126.7 L124.0 129.9"/>
        <path className="iso-wire" d="M124.0 129.9 L117.7 132.2 L110.4 133.6 L102.5 133.9 L94.9 133.0 L88.0 131.1 L82.4 128.4 L78.7 124.9 L77.0 121.1 L77.6 117.2 L80.3 113.5 L85.0 110.4"/>
        <path className="iso-wire" d="M124.0 101.8 L124.0 129.9"/>
        <path className="iso-wire" d="M88.0 103.1 L88.0 131.1"/>
        <path className="iso-wire--hidden" d="M85.0 82.3 L85.0 110.4"/>
        <path className="iso-wire--hidden" d="M121.0 81.0 L121.0 109.1"/>
        <path className="iso-shadow" d="M500.0 245.7 L487.6 250.5 L473.0 253.5 L457.4 254.5 L441.9 253.5 L427.3 250.5 L414.9 245.7 L405.3 239.5 L399.3 232.2 L397.2 224.4 L399.3 216.6 L405.3 209.4 L414.9 203.1 L427.3 198.3 L441.9 195.3 L457.4 194.3 L473.0 195.3 L487.6 198.3 L500.0 203.1 L509.6 209.4 L515.6 216.6 L517.7 224.4 L515.6 232.2 L509.6 239.5 Z"/>
        <path className="iso-wire" d="M457.4 146.4 L457.4 198.8"/>
        <path className="iso-wire" d="M457.4 204.9 L457.4 198.8"/>
        <path className="iso-wire" d="M457.4 146.4 L411.1 175.7"/>
        <path className="iso-wire" d="M457.4 204.9 L411.1 175.7"/>
        <path className="iso-wire" d="M457.4 146.4 L457.4 152.5"/>
        <path className="iso-wire" d="M457.4 204.9 L457.4 152.5"/>
        <path className="iso-wire" d="M457.4 146.4 L503.8 175.7"/>
        <path className="iso-wire--hidden" d="M457.4 204.9 L503.8 175.7"/>
        <path className="iso-wire" d="M457.4 198.8 L411.1 175.7"/>
        <path className="iso-wire" d="M411.1 175.7 L457.4 152.5"/>
        <path className="iso-wire--hidden" d="M457.4 152.5 L503.8 175.7"/>
        <path className="iso-wire" d="M503.8 175.7 L457.4 198.8"/>
        <path className="iso-shadow" d="M322.4 334.4 L308.8 339.6 L293.1 342.8 L276.1 343.9 L259.1 342.8 L243.4 339.6 L229.8 334.4 L219.4 327.6 L212.8 319.7 L210.6 311.2 L212.8 302.7 L219.4 294.8 L229.8 288.0 L243.4 282.8 L259.1 279.6 L276.1 278.5 L293.1 279.6 L308.8 282.8 L322.4 288.0 L332.8 294.8 L339.4 302.7 L341.6 311.2 L339.4 319.7 L332.8 327.6 Z"/>
        <path className="iso-wire" d="M313.1 312.6 L262.5 319.3 L225.5 300.8 L239.1 275.5 L289.7 268.7 L326.7 287.3 Z"/>
        <path className="iso-wire--hidden" d="M239.1 292.7 L289.7 285.9 L326.7 304.4 L313.1 329.7"/>
        <path className="iso-wire" d="M313.1 329.7 L262.5 336.5 L225.5 318.0 L239.1 292.7"/>
        <path className="iso-wire" d="M313.1 312.6 L313.1 329.7"/>
        <path className="iso-wire" d="M262.5 319.3 L262.5 336.5"/>
        <path className="iso-wire--hidden" d="M239.1 275.5 L239.1 292.7"/>
        <path className="iso-wire--hidden" d="M289.7 268.7 L289.7 285.9"/>
        <path className="iso-link" d="M233.2 149.4 L135.7 126.0"/>
        <path className="iso-arrow" d="M145.5 123.7 L135.7 126.0 L143.4 132.4"/>
        <circle className="iso-packet" cx="233.2" cy="149.4" r="3.2" style={{ '--dx': '-97.5px', '--dy': '-23.4px' } as CSSProperties}/>
        <circle className="iso-packet iso-packet--2" cx="233.2" cy="149.4" r="3.2" style={{ '--dx': '-97.5px', '--dy': '-23.4px' } as CSSProperties}/>
        <path className="iso-link" d="M330.7 161.1 L416.5 168.8"/>
        <path className="iso-arrow" d="M407.1 172.5 L416.5 168.8 L407.9 163.6"/>
        <circle className="iso-packet" cx="330.7" cy="161.1" r="3.2" style={{ '--dx': '85.8px', '--dy': '7.8px' } as CSSProperties}/>
        <circle className="iso-packet iso-packet--2" cx="330.7" cy="161.1" r="3.2" style={{ '--dx': '85.8px', '--dy': '7.8px' } as CSSProperties}/>
        <path className="iso-link" d="M276.1 211.8 L270.2 279.0"/>
        <path className="iso-arrow" d="M266.5 269.7 L270.2 279.0 L275.5 270.4"/>
        <circle className="iso-packet" cx="276.1" cy="211.8" r="3.2" style={{ '--dx': '-5.9px', '--dy': '67.3px' } as CSSProperties}/>
        <circle className="iso-packet iso-packet--2" cx="276.1" cy="211.8" r="3.2" style={{ '--dx': '-5.9px', '--dy': '67.3px' } as CSSProperties}/>
        <path className="iso-orbit" d="M356.1 203.0 L345.5 207.6 L333.8 211.5 L321.2 214.6 L307.8 216.9 L294.0 218.3 L280.0 218.7 L266.0 218.3 L252.2 216.9 L238.8 214.6 L226.2 211.5 L214.5 207.6 L204.0 203.0 L194.7 197.7 L186.9 191.8 L180.6 185.5 L176.1 178.9 L173.4 172.0 L172.4 164.9 L173.4 157.9 L176.1 151.0 L180.6 144.4 L186.9 138.1 L194.7 132.2 L203.9 126.9 L214.5 122.3 L226.2 118.4 L238.8 115.3 L252.2 113.0 L266.0 111.6 L280.0 111.2 L294.0 111.6 L307.8 113.0 L321.2 115.3 L333.8 118.4 L345.5 122.3 L356.0 126.9 L365.3 132.2 L373.1 138.1 L379.4 144.4 L383.9 151.0 L386.6 157.9 L387.6 164.9 L386.6 172.0 L383.9 178.9 L379.4 185.5 L373.1 191.8 L365.3 197.7 Z"/>
        <g className="iso-tag"><rect x="89.3" y="62.3" width="73.2" height="19" rx="2"/><text x="125.9" y="76.3" textAnchor="middle">POSTGRES</text></g>
        <g className="iso-tag iso-tag--accent"><rect x="228.6" y="78.8" width="102.8" height="19" rx="2"/><text x="280.0" y="92.8" textAnchor="middle">API · BACKEND</text></g>
        <g className="iso-tag"><rect x="417.1" y="114.9" width="80.6" height="19" rx="2"/><text x="457.4" y="128.9" textAnchor="middle">APP MÓVIL</text></g>
        <g className="iso-tag"><rect x="209.9" y="254.4" width="132.4" height="19" rx="2"/><text x="276.1" y="268.4" textAnchor="middle">SOLANA · STELLAR</text></g>
        <text className="iso-note" x="457.4" y="161.6" textAnchor="middle">llaves en el chip</text>
        <path className="iso-leader" d="M457.4 130.0 L457.4 152.0"/>
        </svg>
    </div>
);

export default ArchDiagram;
