"use client";

/* Escena isometrica de alambre del hero: la arquitectura real del sistema.
   App movil (Expo/React Native) con las llaves en el chip del dispositivo,
   API NestJS como orquestador que no custodia, Postgres de metadatos y dos
   redes de liquidacion. El acuerdo de confidencialidad permite describir la
   arquitectura, no capturar el producto.
   Todo es SVG + CSS: cero JavaScript anadido, cero dependencias. */

const ArchDiagram = () => (
    <div className="p3-iso" aria-hidden>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 330" role="img" aria-label="Arquitectura del sistema">
        <defs>
          <radialGradient id="gf" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1"/>
            <stop offset="55%" stopColor="#fff" stopOpacity="0.55"/>
            <stop offset="100%" stopColor="#fff" stopOpacity="0"/>
          </radialGradient>
          <mask id="gm" maskUnits="userSpaceOnUse" x="0" y="0" width="440" height="330">
            <rect width="440" height="330" fill="url(#gf)"/>
          </mask>
        </defs>
        <g mask="url(#gm)" className="iso-grid">
        <path className="iso-grid__line" d="M216.0 -66.0 L-232.0 158.0"/>
        <path className="iso-grid__line" d="M248.0 -50.0 L-200.0 174.0"/>
        <path className="iso-grid__line" d="M280.0 -34.0 L-168.0 190.0"/>
        <path className="iso-grid__line" d="M312.0 -18.0 L-136.0 206.0"/>
        <path className="iso-grid__line" d="M344.0 -2.0 L-104.0 222.0"/>
        <path className="iso-grid__line" d="M376.0 14.0 L-72.0 238.0"/>
        <path className="iso-grid__line" d="M408.0 30.0 L-40.0 254.0"/>
        <path className="iso-grid__line" d="M440.0 46.0 L-8.0 270.0"/>
        <path className="iso-grid__line" d="M472.0 62.0 L24.0 286.0"/>
        <path className="iso-grid__line" d="M504.0 78.0 L56.0 302.0"/>
        <path className="iso-grid__line" d="M536.0 94.0 L88.0 318.0"/>
        <path className="iso-grid__line" d="M568.0 110.0 L120.0 334.0"/>
        <path className="iso-grid__line" d="M600.0 126.0 L152.0 350.0"/>
        <path className="iso-grid__line" d="M632.0 142.0 L184.0 366.0"/>
        <path className="iso-grid__line" d="M664.0 158.0 L216.0 382.0"/>
        <path className="iso-grid__line" d="M216.0 -66.0 L664.0 158.0"/>
        <path className="iso-grid__line" d="M184.0 -50.0 L632.0 174.0"/>
        <path className="iso-grid__line" d="M152.0 -34.0 L600.0 190.0"/>
        <path className="iso-grid__line" d="M120.0 -18.0 L568.0 206.0"/>
        <path className="iso-grid__line" d="M88.0 -2.0 L536.0 222.0"/>
        <path className="iso-grid__line" d="M56.0 14.0 L504.0 238.0"/>
        <path className="iso-grid__line" d="M24.0 30.0 L472.0 254.0"/>
        <path className="iso-grid__line" d="M-8.0 46.0 L440.0 270.0"/>
        <path className="iso-grid__line" d="M-40.0 62.0 L408.0 286.0"/>
        <path className="iso-grid__line" d="M-72.0 78.0 L376.0 302.0"/>
        <path className="iso-grid__line" d="M-104.0 94.0 L344.0 318.0"/>
        <path className="iso-grid__line" d="M-136.0 110.0 L312.0 334.0"/>
        <path className="iso-grid__line" d="M-168.0 126.0 L280.0 350.0"/>
        <path className="iso-grid__line" d="M-200.0 142.0 L248.0 366.0"/>
        <path className="iso-grid__line" d="M-232.0 158.0 L216.0 382.0"/>
        </g>
        <path className="iso-wire--accent" d="M216.0 66.8 L276.8 97.2 L216.0 127.6 L155.2 97.2 Z"/>
        <path className="iso-wire--accent" d="M216.0 66.8 L216.0 127.6"/>
        <path className="iso-wire--accent" d="M276.8 97.2 L276.8 158.0"/>
        <path className="iso-wire--accent" d="M216.0 127.6 L216.0 188.4"/>
        <path className="iso-wire--accent" d="M155.2 97.2 L155.2 158.0"/>
        <path className="iso-wire--accent" d="M155.2 158.0 L216.0 188.4"/>
        <path className="iso-wire--accent" d="M216.0 188.4 L276.8 158.0"/>
        <path className="iso-wire--hidden" d="M216.0 127.6 L276.8 158.0"/>
        <path className="iso-wire--hidden" d="M216.0 127.6 L155.2 158.0"/>
        <path className="iso-wire" d="M89.9 99.8 L84.0 101.8 L77.0 102.8 L69.8 102.5 L63.3 100.9 L58.1 98.4 L55.1 95.1 L54.5 91.5 L56.3 88.0 L60.5 85.0 L66.4 83.0 L73.4 82.0 L80.6 82.3 L87.1 83.9 L92.3 86.4 L95.3 89.7 L95.9 93.3 L94.1 96.8 Z"/>
        <path className="iso-wire--hidden" d="M60.5 115.4 L66.4 113.4 L73.4 112.4 L80.6 112.7 L87.1 114.3 L92.3 116.8 L95.3 120.1 L95.9 123.7 L94.1 127.2 L89.9 130.2"/>
        <path className="iso-wire" d="M89.9 130.2 L84.0 132.2 L77.0 133.2 L69.8 132.9 L63.3 131.3 L58.1 128.8 L55.1 125.5 L54.5 121.9 L56.3 118.4 L60.5 115.4"/>
        <path className="iso-wire" d="M89.9 99.8 L89.9 130.2"/>
        <path className="iso-wire" d="M63.3 100.9 L63.3 131.3"/>
        <path className="iso-wire--hidden" d="M60.5 85.0 L60.5 115.4"/>
        <path className="iso-wire--hidden" d="M87.1 83.9 L87.1 114.3"/>
        <path className="iso-wire" d="M89.9 79.6 L84.0 81.7 L77.0 82.6 L69.8 82.3 L63.3 80.8 L58.1 78.2 L55.1 74.9 L54.5 71.3 L56.3 67.8 L60.5 64.9 L66.4 62.8 L73.4 61.9 L80.6 62.2 L87.1 63.7 L92.3 66.3 L95.3 69.5 L95.9 73.1 L94.1 76.6 Z"/>
        <path className="iso-wire--hidden" d="M60.5 86.6 L66.4 84.6 L73.4 83.6 L80.6 83.9 L87.1 85.5 L92.3 88.0 L95.3 91.3 L95.9 94.9 L94.1 98.4 L89.9 101.4"/>
        <path className="iso-wire" d="M89.9 101.4 L84.0 103.4 L77.0 104.4 L69.8 104.1 L63.3 102.5 L58.1 100.0 L55.1 96.7 L54.5 93.1 L56.3 89.6 L60.5 86.6"/>
        <path className="iso-wire" d="M89.9 79.6 L89.9 101.4"/>
        <path className="iso-wire" d="M63.3 80.8 L63.3 102.5"/>
        <path className="iso-wire--hidden" d="M60.5 64.9 L60.5 86.6"/>
        <path className="iso-wire--hidden" d="M87.1 63.7 L87.1 85.5"/>
        <path className="iso-wire" d="M353.6 113.2 L353.6 154.5"/>
        <path className="iso-wire" d="M353.6 159.6 L353.6 154.5"/>
        <path className="iso-wire" d="M353.6 113.2 L317.4 136.4"/>
        <path className="iso-wire" d="M353.6 159.6 L317.4 136.4"/>
        <path className="iso-wire" d="M353.6 113.2 L353.6 118.3"/>
        <path className="iso-wire" d="M353.6 159.6 L353.6 118.3"/>
        <path className="iso-wire" d="M353.6 113.2 L389.8 136.4"/>
        <path className="iso-wire--hidden" d="M353.6 159.6 L389.8 136.4"/>
        <path className="iso-wire" d="M353.6 154.5 L317.4 136.4"/>
        <path className="iso-wire" d="M317.4 136.4 L353.6 118.3"/>
        <path className="iso-wire--hidden" d="M353.6 118.3 L389.8 136.4"/>
        <path className="iso-wire" d="M389.8 136.4 L353.6 154.5"/>
        <path className="iso-wire" d="M240.0 244.6 L198.5 250.1 L168.1 234.9 L179.2 214.2 L220.7 208.6 L251.1 223.8 Z"/>
        <path className="iso-wire--hidden" d="M179.2 227.6 L220.7 222.0 L251.1 237.2 L240.0 258.0"/>
        <path className="iso-wire" d="M240.0 258.0 L198.5 263.6 L168.1 248.4 L179.2 227.6"/>
        <path className="iso-wire" d="M240.0 244.6 L240.0 258.0"/>
        <path className="iso-wire" d="M198.5 250.1 L198.5 263.6"/>
        <path className="iso-wire--hidden" d="M179.2 214.2 L179.2 227.6"/>
        <path className="iso-wire--hidden" d="M220.7 208.6 L220.7 222.0"/>
        <path className="iso-link iso-link--strong" d="M104.0 105.2 L176.0 118.8"/>
        <path className="iso-link iso-link--strong" d="M252.8 125.2 L321.6 127.6"/>
        <path className="iso-link iso-link--strong" d="M217.6 162.0 L203.2 196.4"/>
        <text className="iso-label" x="64.0" y="58.0" textAnchor="end">POSTGRES</text>
        <text className="iso-label iso-label--accent" x="216.0" y="63.6" textAnchor="middle">API · NESTJS</text>
        <text className="iso-label" x="363.2" y="102.0" textAnchor="start">APP MÓVIL</text>
        <text className="iso-label" x="240.6" y="264.7" textAnchor="start">SOLANA · STELLAR</text>
        <text className="iso-label iso-label--note" x="363.2" y="164.0" textAnchor="start">llaves en el chip</text>
        </svg>
    </div>
);

export default ArchDiagram;
