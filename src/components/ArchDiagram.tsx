const ArchDiagram = () => (
    <div className="p3-iso" aria-hidden>
        <svg viewBox="0 0 900 640">
            <defs>
              <radialGradient id="gridfade" cx="50%" cy="52%" r="50%">
                <stop offset="0%" stopColor="#fff" stopOpacity="1"/>
                <stop offset="55%" stopColor="#fff" stopOpacity="0.5"/>
                <stop offset="100%" stopColor="#fff" stopOpacity="0"/>
              </radialGradient>
              <mask id="gfade" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="640">
                <rect width="900" height="640" fill="url(#gridfade)" />
              </mask>
              <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <g mask="url(#gfade)" className="iso-grid">
            <path className="iso-grid__line" d="M470.0 -120.0 L-370.0 300.0" />
            <path className="iso-grid__line" d="M500.0 -105.0 L-340.0 315.0" />
            <path className="iso-grid__line" d="M530.0 -90.0 L-310.0 330.0" />
            <path className="iso-grid__line" d="M560.0 -75.0 L-280.0 345.0" />
            <path className="iso-grid__line" d="M590.0 -60.0 L-250.0 360.0" />
            <path className="iso-grid__line" d="M620.0 -45.0 L-220.0 375.0" />
            <path className="iso-grid__line" d="M650.0 -30.0 L-190.0 390.0" />
            <path className="iso-grid__line" d="M680.0 -15.0 L-160.0 405.0" />
            <path className="iso-grid__line" d="M710.0 0.0 L-130.0 420.0" />
            <path className="iso-grid__line" d="M740.0 15.0 L-100.0 435.0" />
            <path className="iso-grid__line" d="M770.0 30.0 L-70.0 450.0" />
            <path className="iso-grid__line" d="M800.0 45.0 L-40.0 465.0" />
            <path className="iso-grid__line" d="M830.0 60.0 L-10.0 480.0" />
            <path className="iso-grid__line" d="M860.0 75.0 L20.0 495.0" />
            <path className="iso-grid__line" d="M890.0 90.0 L50.0 510.0" />
            <path className="iso-grid__line" d="M920.0 105.0 L80.0 525.0" />
            <path className="iso-grid__line" d="M950.0 120.0 L110.0 540.0" />
            <path className="iso-grid__line" d="M980.0 135.0 L140.0 555.0" />
            <path className="iso-grid__line" d="M1010.0 150.0 L170.0 570.0" />
            <path className="iso-grid__line" d="M1040.0 165.0 L200.0 585.0" />
            <path className="iso-grid__line" d="M1070.0 180.0 L230.0 600.0" />
            <path className="iso-grid__line" d="M1100.0 195.0 L260.0 615.0" />
            <path className="iso-grid__line" d="M1130.0 210.0 L290.0 630.0" />
            <path className="iso-grid__line" d="M1160.0 225.0 L320.0 645.0" />
            <path className="iso-grid__line" d="M1190.0 240.0 L350.0 660.0" />
            <path className="iso-grid__line" d="M1220.0 255.0 L380.0 675.0" />
            <path className="iso-grid__line" d="M1250.0 270.0 L410.0 690.0" />
            <path className="iso-grid__line" d="M1280.0 285.0 L440.0 705.0" />
            <path className="iso-grid__line" d="M1310.0 300.0 L470.0 720.0" />
            <path className="iso-grid__line" d="M470.0 -120.0 L1310.0 300.0" />
            <path className="iso-grid__line" d="M440.0 -105.0 L1280.0 315.0" />
            <path className="iso-grid__line" d="M410.0 -90.0 L1250.0 330.0" />
            <path className="iso-grid__line" d="M380.0 -75.0 L1220.0 345.0" />
            <path className="iso-grid__line" d="M350.0 -60.0 L1190.0 360.0" />
            <path className="iso-grid__line" d="M320.0 -45.0 L1160.0 375.0" />
            <path className="iso-grid__line" d="M290.0 -30.0 L1130.0 390.0" />
            <path className="iso-grid__line" d="M260.0 -15.0 L1100.0 405.0" />
            <path className="iso-grid__line" d="M230.0 0.0 L1070.0 420.0" />
            <path className="iso-grid__line" d="M200.0 15.0 L1040.0 435.0" />
            <path className="iso-grid__line" d="M170.0 30.0 L1010.0 450.0" />
            <path className="iso-grid__line" d="M140.0 45.0 L980.0 465.0" />
            <path className="iso-grid__line" d="M110.0 60.0 L950.0 480.0" />
            <path className="iso-grid__line" d="M80.0 75.0 L920.0 495.0" />
            <path className="iso-grid__line" d="M50.0 90.0 L890.0 510.0" />
            <path className="iso-grid__line" d="M20.0 105.0 L860.0 525.0" />
            <path className="iso-grid__line" d="M-10.0 120.0 L830.0 540.0" />
            <path className="iso-grid__line" d="M-40.0 135.0 L800.0 555.0" />
            <path className="iso-grid__line" d="M-70.0 150.0 L770.0 570.0" />
            <path className="iso-grid__line" d="M-100.0 165.0 L740.0 585.0" />
            <path className="iso-grid__line" d="M-130.0 180.0 L710.0 600.0" />
            <path className="iso-grid__line" d="M-160.0 195.0 L680.0 615.0" />
            <path className="iso-grid__line" d="M-190.0 210.0 L650.0 630.0" />
            <path className="iso-grid__line" d="M-220.0 225.0 L620.0 645.0" />
            <path className="iso-grid__line" d="M-250.0 240.0 L590.0 660.0" />
            <path className="iso-grid__line" d="M-280.0 255.0 L560.0 675.0" />
            <path className="iso-grid__line" d="M-310.0 270.0 L530.0 690.0" />
            <path className="iso-grid__line" d="M-340.0 285.0 L500.0 705.0" />
            <path className="iso-grid__line" d="M-370.0 300.0 L470.0 720.0" />
            </g>
            <path className="iso-frontier" d="M296.0 300.0 L470.0 387.0 L470.0 309.0 L296.0 222.0 Z" />
            <path className="iso-frontier" d="M296.0 300.0 L296.0 222.0 L470.0 309.0 L470.0 387.0 Z" />
            <path className="iso-wire--accent" d="M470.0 207.0 L536.0 240.0 L470.0 273.0 L404.0 240.0 Z" />
            <path className="iso-wire--accent" d="M470.0 207.0 L470.0 273.0" />
            <path className="iso-wire--accent" d="M536.0 240.0 L536.0 306.0" />
            <path className="iso-wire--accent" d="M470.0 273.0 L470.0 339.0" />
            <path className="iso-wire--accent" d="M404.0 240.0 L404.0 306.0" />
            <path className="iso-wire--accent" d="M404.0 306.0 L470.0 339.0" />
            <path className="iso-wire--accent" d="M470.0 339.0 L536.0 306.0" />
            <path className="iso-wire--hidden" d="M470.0 273.0 L536.0 306.0" />
            <path className="iso-wire--hidden" d="M470.0 273.0 L404.0 306.0" />
            <path className="iso-wire" d="M347.6 247.8 L343.0 249.6 L337.7 250.7 L332.0 251.0 L326.3 250.7 L321.0 249.6 L316.4 247.8 L312.9 245.5 L310.7 242.9 L309.9 240.0 L310.7 237.1 L312.9 234.5 L316.4 232.2 L321.0 230.4 L326.3 229.3 L332.0 229.0 L337.7 229.3 L343.0 230.4 L347.6 232.2 L351.1 234.5 L353.3 237.1 L354.1 240.0 L353.3 242.9 L351.1 245.5 Z" />
            <path className="iso-wire--hidden" d="M347.6 280.8 L343.0 282.6 L337.7 283.7 L332.0 284.0 L326.3 283.7 L321.0 282.6 L316.4 280.8 L312.9 278.5 L310.7 275.9 L309.9 273.0 L310.7 270.1 L312.9 267.5 L316.4 265.2" />
            <path className="iso-wire" d="M316.4 265.2 L321.0 263.4 L326.3 262.3 L332.0 262.0 L337.7 262.3 L343.0 263.4 L347.6 265.2 L351.1 267.5 L353.3 270.1 L354.1 273.0 L353.3 275.9 L351.1 278.5 L347.6 280.8" />
            <path className="iso-wire--hidden" d="M332.0 251.0 L332.0 284.0" />
            <path className="iso-wire" d="M316.4 247.8 L316.4 280.8" />
            <path className="iso-wire" d="M309.9 240.0 L309.9 273.0" />
            <path className="iso-wire" d="M332.0 229.0 L332.0 262.0" />
            <path className="iso-wire" d="M347.6 229.8 L343.0 231.6 L337.7 232.7 L332.0 233.0 L326.3 232.7 L321.0 231.6 L316.4 229.8 L312.9 227.5 L310.7 224.9 L309.9 222.0 L310.7 219.1 L312.9 216.5 L316.4 214.2 L321.0 212.4 L326.3 211.3 L332.0 211.0 L337.7 211.3 L343.0 212.4 L347.6 214.2 L351.1 216.5 L353.3 219.1 L354.1 222.0 L353.3 224.9 L351.1 227.5 Z" />
            <path className="iso-wire--hidden" d="M347.6 253.8 L343.0 255.6 L337.7 256.7 L332.0 257.0 L326.3 256.7 L321.0 255.6 L316.4 253.8 L312.9 251.5 L310.7 248.9 L309.9 246.0 L310.7 243.1 L312.9 240.5 L316.4 238.2" />
            <path className="iso-wire" d="M316.4 238.2 L321.0 236.4 L326.3 235.3 L332.0 235.0 L337.7 235.3 L343.0 236.4 L347.6 238.2 L351.1 240.5 L353.3 243.1 L354.1 246.0 L353.3 248.9 L351.1 251.5 L347.6 253.8" />
            <path className="iso-wire--hidden" d="M332.0 233.0 L332.0 257.0" />
            <path className="iso-wire" d="M316.4 229.8 L316.4 253.8" />
            <path className="iso-wire" d="M309.9 222.0 L309.9 246.0" />
            <path className="iso-wire" d="M332.0 211.0 L332.0 235.0" />
            <path className="iso-wire" d="M587.0 265.5 L587.0 311.2" />
            <path className="iso-wire" d="M587.0 316.5 L587.0 311.2" />
            <path className="iso-wire" d="M587.0 265.5 L546.7 291.0" />
            <path className="iso-wire" d="M587.0 316.5 L546.7 291.0" />
            <path className="iso-wire" d="M587.0 265.5 L587.0 270.8" />
            <path className="iso-wire" d="M587.0 316.5 L587.0 270.8" />
            <path className="iso-wire" d="M587.0 265.5 L627.3 291.0" />
            <path className="iso-wire--hidden" d="M587.0 316.5 L627.3 291.0" />
            <path className="iso-wire" d="M587.0 311.2 L546.7 291.0" />
            <path className="iso-wire" d="M546.7 291.0 L587.0 270.8" />
            <path className="iso-wire--hidden" d="M587.0 270.8 L627.3 291.0" />
            <path className="iso-wire" d="M627.3 291.0 L587.0 311.2" />
            <path className="iso-wire" d="M467.0 336.0 L498.5 363.8" />
            <path className="iso-wire" d="M467.0 336.0 L478.5 401.0" />
            <path className="iso-wire" d="M467.0 336.0 L424.0 373.7" />
            <path className="iso-wire" d="M498.5 363.8 L478.5 401.0" />
            <path className="iso-wire" d="M478.5 401.0 L424.0 373.7" />
            <path className="iso-wire--hidden" d="M424.0 373.7 L498.5 363.8" />
            <path className="iso-wire" d="M467.0 213.0 L494.0 226.5 L467.0 240.0 L440.0 226.5 Z" />
            <path className="iso-wire" d="M467.0 213.0 L467.0 240.0" />
            <path className="iso-wire" d="M494.0 226.5 L494.0 253.5" />
            <path className="iso-wire" d="M467.0 240.0 L467.0 267.0" />
            <path className="iso-wire" d="M440.0 226.5 L440.0 253.5" />
            <path className="iso-wire" d="M440.0 253.5 L467.0 267.0" />
            <path className="iso-wire" d="M467.0 267.0 L494.0 253.5" />
            <path className="iso-wire--hidden" d="M467.0 240.0 L494.0 253.5" />
            <path className="iso-wire--hidden" d="M467.0 240.0 L440.0 253.5" />
            <path className="iso-link" d="M365.0 253.5 L431.0 262.5" />
            <path className="iso-link" d="M509.0 271.5 L560.0 285.0" />
            <path className="iso-link" d="M473.0 304.5 L467.0 337.5" />
            <path className="iso-link iso-link--faint" d="M476.0 231.0 L467.0 238.5" />
            <text className="iso-label" x="335.0" y="202.5">POSTGRES · METADATOS</text>
            <text className="iso-label iso-label--accent" x="470.0" y="219.0">API · NESTJS</text>
            <text className="iso-label" x="587.0" y="253.5">APP MÓVIL · EXPO</text>
            <text className="iso-label" x="467.0" y="322.5">SOLANA · STELLAR</text>
            <text className="iso-label" x="467.0" y="214.5">WEBHOOKS</text>
        </svg>
    </div>
);

export default ArchDiagram;
