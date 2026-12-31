interface RoseProps {
  cx: number;
  cy: number;
  r: number;
  variant: 'white' | 'pink' | 'blush';
  rotate?: number;
  className?: string;
}

const ROSE_PALETTES = {
  white: {
    outer: '#FFFDFC',
    mid: '#FBF1F3',
    inner: '#F2DCE2',
    core: '#E4BCC7',
    stroke: '#D2B1BA',
    highlight: '#FFFFFF',
  },
  pink: {
    outer: '#F9DBE3',
    mid: '#F1C1CE',
    inner: '#E39FB2',
    core: '#C97B90',
    stroke: '#BC8493',
    highlight: '#FFF2F6',
  },
  blush: {
    outer: '#FDECF0',
    mid: '#F7D3DD',
    inner: '#EDB5C4',
    core: '#D88FA3',
    stroke: '#C898A6',
    highlight: '#FFFAFB',
  },
} as const;

function GardenRose({cx, cy, r, variant, rotate = 0, className}: RoseProps) {
  const p = ROSE_PALETTES[variant];
  const outerAngles = [0, 60, 120, 180, 240, 300];
  const midAngles = [28, 100, 172, 244, 316];
  const innerAngles = [12, 102, 192, 282];

  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate})`}>
      <g className={className}>
      {/* เงาอ่อนใต้กลีบ */}
      <ellipse cx="0" cy={r * 0.14} rx={r * 0.94} ry={r * 0.86} fill="#CFA6B1" opacity="0.18" />

      {/* กลีบชั้นนอก */}
      {outerAngles.map((angle, i) => (
        <g key={`o-${i}`} transform={`rotate(${angle})`}>
          <path
            d={`M ${-r * 0.42} ${-r * 0.18}
               C ${-r * 0.66} ${-r * 0.78}, ${-r * 0.18} ${-r * 1.08}, ${r * 0.08} ${-r * 1.02}
               C ${r * 0.48} ${-r * 0.95}, ${r * 0.68} ${-r * 0.56}, ${r * 0.44} ${-r * 0.14}
               Z`}
            fill={i % 2 === 0 ? p.outer : p.highlight}
            stroke={p.stroke}
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* กลีบชั้นกลาง */}
      {midAngles.map((angle, i) => (
        <g key={`m-${i}`} transform={`rotate(${angle})`}>
          <path
            d={`M ${-r * 0.34} ${-r * 0.06}
               C ${-r * 0.52} ${-r * 0.58}, ${-r * 0.12} ${-r * 0.78}, ${r * 0.08} ${-r * 0.72}
               C ${r * 0.42} ${-r * 0.64}, ${r * 0.5} ${-r * 0.34}, ${r * 0.32} ${-r * 0.05}
               Z`}
            fill={i % 2 === 0 ? p.mid : p.outer}
            stroke={p.stroke}
            strokeWidth="0.88"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* กลีบชั้นใน */}
      {innerAngles.map((angle, i) => (
        <g key={`i-${i}`} transform={`rotate(${angle})`}>
          <path
            d={`M ${-r * 0.24} ${r * 0.02}
               C ${-r * 0.36} ${-r * 0.38}, ${-r * 0.04} ${-r * 0.52}, ${r * 0.1} ${-r * 0.46}
               C ${r * 0.3} ${-r * 0.38}, ${r * 0.34} ${-r * 0.14}, ${r * 0.18} ${r * 0.02}
               Z`}
            fill={i % 2 === 0 ? p.inner : p.mid}
            stroke={p.stroke}
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* ใจกลางดอกกุหลาบม้วนเกลียว */}
      <circle cx="0" cy="0" r={r * 0.24} fill={p.core} opacity="0.85" />
      <path
        d={`M ${-r * 0.03} ${-r * 0.04}
           C ${r * 0.08} ${-r * 0.12}, ${r * 0.16} ${r * 0.02}, ${r * 0.06} ${r * 0.1}
           C ${-r * 0.06} ${r * 0.18}, ${-r * 0.2} ${r * 0.04}, ${-r * 0.11} ${-r * 0.12}
           C ${-r * 0.02} ${-r * 0.26}, ${r * 0.22} ${-r * 0.2}, ${r * 0.24} ${r * 0.02}`}
        fill="none"
        stroke={p.stroke}
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      </g>
    </g>
  );
}

interface PeonyProps {
  cx: number;
  cy: number;
  r: number;
  variant: 'pink' | 'cream' | 'rose';
  rotate?: number;
  className?: string;
}

const PEONY_PALETTES = {
  pink: {
    rim: '#FBE5EB',
    outer: '#F5CBD7',
    mid: '#ECAEBF',
    inner: '#DF92A8',
    stroke: '#BA8191',
    stamen: '#F2D2A2',
  },
  cream: {
    rim: '#FFFFFF',
    outer: '#FDF4F5',
    mid: '#F8E3E8',
    inner: '#F0CBD5',
    stroke: '#CCA9B2',
    stamen: '#EED1A2',
  },
  rose: {
    rim: '#F6D1DC',
    outer: '#EEB7C7',
    mid: '#E19AB0',
    inner: '#CE7D95',
    stroke: '#AD7081',
    stamen: '#F3D6A9',
  },
} as const;

function PeonyBloom({cx, cy, r, variant, rotate = 0, className}: PeonyProps) {
  const p = PEONY_PALETTES[variant];
  const ring1 = [0, 45, 90, 135, 180, 225, 270, 315];
  const ring2 = [20, 72, 124, 176, 228, 280, 332];
  const ring3 = [8, 68, 128, 188, 248, 308];

  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate})`}>
      <g className={className}>
      <ellipse cx="0" cy={r * 0.12} rx={r * 0.96} ry={r * 0.88} fill="#C697A4" opacity="0.16" />

      {/* กลีบพีโอนีนอกสุดทรงหยักฟู */}
      {ring1.map((angle, i) => (
        <g key={`p1-${i}`} transform={`rotate(${angle})`}>
          <path
            d={`M ${-r * 0.36} ${-r * 0.18}
               C ${-r * 0.56} ${-r * 0.68}, ${-r * 0.38} ${-r * 1.05}, ${-r * 0.12} ${-r * 1.04}
               Q 0 ${-r * 1.12} ${r * 0.14} ${-r * 1.02}
               C ${r * 0.42} ${-r * 1.02}, ${r * 0.58} ${-r * 0.62}, ${r * 0.36} ${-r * 0.16}
               Z`}
            fill={i % 2 === 0 ? p.rim : p.outer}
            stroke={p.stroke}
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* กลีบกลางซ้อนหนา */}
      {ring2.map((angle, i) => (
        <g key={`p2-${i}`} transform={`rotate(${angle})`}>
          <path
            d={`M ${-r * 0.29} ${-r * 0.08}
               C ${-r * 0.46} ${-r * 0.56}, ${-r * 0.26} ${-r * 0.84}, ${-r * 0.04} ${-r * 0.82}
               Q ${r * 0.08} ${-r * 0.88} ${r * 0.2} ${-r * 0.78}
               C ${r * 0.4} ${-r * 0.68}, ${r * 0.44} ${-r * 0.38}, ${r * 0.26} ${-r * 0.08}
               Z`}
            fill={i % 2 === 0 ? p.outer : p.mid}
            stroke={p.stroke}
            strokeWidth="0.82"
          />
        </g>
      ))}

      {/* กลีบในโอบเกสร */}
      {ring3.map((angle, i) => (
        <g key={`p3-${i}`} transform={`rotate(${angle})`}>
          <path
            d={`M ${-r * 0.22} ${r * 0.02}
               C ${-r * 0.34} ${-r * 0.36}, ${-r * 0.16} ${-r * 0.56}, ${r * 0.04} ${-r * 0.5}
               C ${r * 0.26} ${-r * 0.46}, ${r * 0.3} ${-r * 0.18}, ${r * 0.18} ${r * 0.02}
               Z`}
            fill={i % 2 === 0 ? p.mid : p.inner}
            stroke={p.stroke}
            strokeWidth="0.72"
          />
        </g>
      ))}

      {/* เกสรสีครีมทองละมุน */}
      <circle cx="0" cy="0" r={r * 0.16} fill={p.inner} opacity="0.9" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        const sx = Math.cos(rad) * r * 0.16;
        const sy = Math.sin(rad) * r * 0.16;
        return (
          <circle
            key={`st-${a}`}
            cx={sx}
            cy={sy}
            r={Math.max(1.4, r * 0.036)}
            fill={p.stamen}
            opacity="0.95"
          />
        );
      })}
      <circle cx="0" cy="0" r={Math.max(1.6, r * 0.04)} fill="#FFF8EC" />
      </g>
    </g>
  );
}

function BabysBreathCluster({
  cx,
  cy,
  scale = 1,
  className,
}: {
  cx: number;
  cy: number;
  scale?: number;
  className?: string;
}) {
  const dots = [
    [-16, -24, 3.6],
    [-4, -30, 4.1],
    [10, -25, 3.4],
    [19, -12, 3.2],
    [-12, -10, 3.1],
    [2, -15, 3.8],
    [12, -4, 3],
    [-21, -13, 2.8],
  ];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <g className={className}>
      <path
        d="M0 16 C0 2, -2 -10, -4 -30 M0 8 C5 -4, 10 -14, 10 -25 M0 6 C-8 -2, -14 -10, -16 -24 M0 2 C8 -2, 14 -6, 19 -12 M0 -2 C-9 -6, -15 -9, -21 -13"
        stroke="#B8C3B9"
        strokeWidth="1.15"
        strokeLinecap="round"
        fill="none"
      />
      {dots.map(([dx, dy, dr], i) => (
        <g key={`bb-${i}`}>
          <circle cx={dx} cy={dy} r={dr + 1.2} fill="#FFF7F9" opacity="0.7" />
          <circle cx={dx} cy={dy} r={dr} fill="#FFFFFF" stroke="#E4CBD2" strokeWidth="0.6" />
          <circle cx={dx} cy={dy} r={dr * 0.34} fill="#F2DCE2" />
        </g>
      ))}
      </g>
    </g>
  );
}

function EucalyptusSprig({
  x,
  y,
  rotate,
  scale = 1,
  className,
}: {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
  className?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <g className={className}>
      <path
        d="M0 0 Q-3 -42 2 -96"
        stroke="#9FAEA3"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
      {[
        {ly: -18, side: -1, rx: 10, ry: 6.5, r: -35},
        {ly: -30, side: 1, rx: 11, ry: 7, r: 30},
        {ly: -46, side: -1, rx: 10.5, ry: 6.8, r: -32},
        {ly: -60, side: 1, rx: 9.5, ry: 6.4, r: 28},
        {ly: -76, side: -1, rx: 8.5, ry: 5.8, r: -26},
        {ly: -90, side: 1, rx: 7, ry: 5, r: 16},
      ].map((leaf, idx) => (
        <ellipse
          key={`leaf-${idx}`}
          cx={leaf.side * 10}
          cy={leaf.ly}
          rx={leaf.rx}
          ry={leaf.ry}
          transform={`rotate(${leaf.r} ${leaf.side * 10} ${leaf.ly})`}
          fill={idx % 2 === 0 ? '#D8E0D9' : '#C9D5CC'}
          stroke="#9FB0A4"
          strokeWidth="0.75"
        />
      ))}
      </g>
    </g>
  );
}

/**
 * ช่อดอกไม้ 2D โทนขาว-ชมพู สไตล์ Editorial Fine-Art Botanical
 * ประกอบด้วยกุหลาบขาว กุหลาบชมพูพาสเทล พีโอนี ยิปโซ กระดาษห่อครีม-ขาว และโบว์ซาติน
 */
export function GrandBouquet() {
  return (
    <svg
      viewBox="0 0 460 510"
      className="h-auto w-full select-none overflow-visible"
      role="img"
      aria-label="ช่อดอกไม้สีขาวและชมพูพาสเทลผูกโบว์ริบบิ้นพร้อมซองจดหมาย"
    >
      <defs>
        <linearGradient id="wrapBackLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FAF1F2" />
          <stop offset="100%" stopColor="#F1DFE3" />
        </linearGradient>
        <linearGradient id="wrapBackRight" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDFC" />
          <stop offset="55%" stopColor="#F9ECEF" />
          <stop offset="100%" stopColor="#EED6DC" />
        </linearGradient>
        <linearGradient id="wrapCenterBack" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FCF4F6" />
          <stop offset="100%" stopColor="#F2DFE4" />
        </linearGradient>
        <linearGradient id="wrapFrontLeft" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#FCF5F6" />
          <stop offset="100%" stopColor="#F3E1E5" />
        </linearGradient>
        <linearGradient id="wrapFrontRight" x1="85%" y1="0%" x2="15%" y2="100%">
          <stop offset="0%" stopColor="#FFFDFD" />
          <stop offset="62%" stopColor="#FBF0F2" />
          <stop offset="100%" stopColor="#EFD8DE" />
        </linearGradient>
        <linearGradient id="tissueBlush" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5F7" />
          <stop offset="100%" stopColor="#F5D3DC" />
        </linearGradient>
        <linearGradient id="ribbonMain" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FADCE4" />
          <stop offset="50%" stopColor="#EEBAC8" />
          <stop offset="100%" stopColor="#DC9CAE" />
        </linearGradient>
        <linearGradient id="ribbonShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D692A5" />
          <stop offset="100%" stopColor="#B86B7F" />
        </linearGradient>
        <radialGradient id="bouquetHalo" cx="50%" cy="40%" r="48%">
          <stop offset="0%" stopColor="#F7D6DF" stopOpacity="0.44" />
          <stop offset="65%" stopColor="#FCEEF2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFDFD" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* แสงฟุ้งนุ่มด้านหลังช่อ */}
      <circle cx="230" cy="210" r="205" fill="url(#bouquetHalo)" />

      <g className="animate-bouquet-sway">
        {/* กระดาษห่อด้านหลัง (ทรงจีบสูงแบบสตูดิโอจัดดอกไม้) */}
        <g>
          {/* เงาอ่อนรองรับกระดาษห่อ */}
          <path
            d="M54 170 C94 122, 148 106, 186 122 L232 104 L278 122 C316 106, 370 122, 410 170 L300 404 L232 414 L164 404 Z"
            fill="#C796A4"
            opacity="0.12"
          />
          {/* แผ่นหลังกลาง */}
          <path
            d="M150 94 C188 68, 272 68, 310 94 L296 320 L164 320 Z"
            fill="url(#wrapCenterBack)"
            stroke="#DFC4CC"
            strokeWidth="1"
          />
          {/* แผ่นซ้ายกว้าง */}
          <path
            d="M52 162 C92 114, 146 98, 184 114 L224 398 L164 390 L66 226 Z"
            fill="url(#wrapBackLeft)"
            stroke="#DBC0C8"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* แผ่นขวากว้าง */}
          <path
            d="M408 162 C368 114, 314 98, 276 114 L236 398 L296 390 L394 226 Z"
            fill="url(#wrapBackRight)"
            stroke="#DBC0C8"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* แผ่นทิชชูสีชมพูอ่อนหยักด้านใน */}
          <path
            d="M84 190 Q110 132 152 146 Q178 96 230 112 Q282 96 308 146 Q350 132 376 190 L294 316 L166 316 Z"
            fill="url(#tissueBlush)"
            opacity="0.72"
            stroke="#E7C2CD"
            strokeWidth="0.85"
          />
        </g>

        {/* กิ่งยูคาลิปตัสและยิปโซด้านหลัง (ไหวเบาๆ ตามลม) */}
        <EucalyptusSprig x={128} y={248} rotate={-36} scale={1.12} className="animate-sprig" />
        <EucalyptusSprig x={332} y={248} rotate={38} scale={1.12} className="animate-sprig-delayed" />
        <EucalyptusSprig x={190} y={182} rotate={-14} scale={0.96} className="animate-sprig-delayed" />
        <EucalyptusSprig x={274} y={184} rotate={16} scale={0.96} className="animate-sprig" />

        <BabysBreathCluster cx={102} cy={176} scale={1.12} className="animate-sprig-delayed" />
        <BabysBreathCluster cx={358} cy={178} scale={1.1} className="animate-sprig" />
        <BabysBreathCluster cx={230} cy={104} scale={1.06} className="animate-sprig" />
        <BabysBreathCluster cx={148} cy={128} scale={0.92} className="animate-sprig-delayed" />
        <BabysBreathCluster cx={312} cy={126} scale={0.94} className="animate-sprig" />

        {/* ก้านดอกไม้ด้านล่าง */}
        <g stroke="#9EB0A2" strokeWidth="3.2" strokeLinecap="round" opacity="0.78">
          <path d="M222 332 L212 480" />
          <path d="M230 332 L230 490" />
          <path d="M238 332 L248 478" />
          <path d="M218 350 L198 468" strokeWidth="2.4" />
          <path d="M242 350 L262 468" strokeWidth="2.4" />
        </g>

        {/* พุ่มดอกไม้หลัก (ขนาดใหญ่ แกรนด์ แต่โทนขาว-ชมพูอ่อนหวาน) */}
        {/* แถวหลัง */}
        <PeonyBloom cx={158} cy={166} r={46} variant="cream" rotate={-10} className="animate-flower-b" />
        <PeonyBloom cx={302} cy={168} r={45} variant="cream" rotate={14} className="animate-flower-a" />
        <GardenRose cx={230} cy={142} r={44} variant="pink" rotate={-6} className="animate-flower-b" />

        {/* แถวข้างซ้าย-ขวา */}
        <GardenRose cx={112} cy={222} r={39} variant="blush" rotate={-22} className="animate-flower-a" />
        <GardenRose cx={348} cy={222} r={39} variant="blush" rotate={24} className="animate-flower-b" />

        {/* ดอกพีโอนีเด่นกลาง-ซ้าย และขวา */}
        <PeonyBloom cx={176} cy={228} r={52} variant="pink" rotate={-6} className="animate-flower-a" />
        <PeonyBloom cx={284} cy={230} r={50} variant="rose" rotate={12} className="animate-flower-b" />

        {/* กุหลาบขาวคู่เด่นตรงกลางด้านหน้า */}
        <GardenRose cx={230} cy={204} r={48} variant="white" rotate={18} className="animate-flower-a" />
        <GardenRose cx={136} cy={276} r={34} variant="white" rotate={-14} className="animate-flower-b" />
        <GardenRose cx={324} cy={276} r={34} variant="pink" rotate={16} className="animate-flower-a" />
        <PeonyBloom cx={230} cy={272} r={40} variant="cream" rotate={4} className="animate-flower-b" />

        {/* ตูมกุหลาบเล็กและยิปโซแต้มรายละเอียดรอบขอบ */}
        <GardenRose cx={184} cy={118} r={22} variant="blush" rotate={-12} className="animate-flower-a" />
        <GardenRose cx={278} cy={120} r={22} variant="white" rotate={20} className="animate-flower-b" />
        <BabysBreathCluster cx={146} cy={246} scale={0.74} className="animate-sprig" />
        <BabysBreathCluster cx={314} cy={246} scale={0.74} className="animate-sprig-delayed" />

        {/* ปลายกระดาษห่อด้านหน้าทรงซ้อนทับแบบงานแฮนด์เมด */}
        <g>
          {/* กระดาษจีบซ้าย */}
          <path
            d="M80 250 C138 286, 186 306, 232 332 L212 454 C198 446, 178 416, 152 380 L84 268 Z"
            fill="url(#wrapFrontLeft)"
            stroke="#DFC4CC"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* กระดาษจีบขวา */}
          <path
            d="M380 250 C322 286, 274 306, 228 332 L248 454 C262 446, 282 416, 308 380 L376 268 Z"
            fill="url(#wrapFrontRight)"
            stroke="#D9BAC3"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* เส้นพับบางเบาเพิ่มมิติกระดาษ */}
          <path
            d="M114 274 L212 410 M346 274 L248 410"
            stroke="#E5C8D0"
            strokeWidth="0.9"
            opacity="0.7"
          />
          {/* ชายกระดาษด้านล่างรูปตัววี */}
          <path
            d="M196 364 L264 364 L276 472 C252 464, 208 464, 184 472 Z"
            fill="url(#wrapCenterBack)"
            stroke="#DBC0C8"
            strokeWidth="0.95"
          />
        </g>

        {/* ริบบิ้นผ้าซาตินสีชมพูพาสเทลตุ่นๆ */}
        <g>
          {/* ชายริบบิ้นซ้ายพลิ้วไหว */}
          <g className="animate-ribbon-left">
            <path
              d="M224 374 C202 398, 178 424, 154 452 C146 462, 138 468, 134 474 L154 470 L162 486 C176 458, 198 426, 228 382 Z"
              fill="url(#ribbonMain)"
              stroke="#C88B9B"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M214 388 C196 414, 178 440, 158 466"
              stroke="#FFF4F7"
              strokeWidth="1.2"
              opacity="0.65"
              fill="none"
            />
          </g>

          {/* ชายริบบิ้นขวาพลิ้วไหว */}
          <g className="animate-ribbon-right">
            <path
              d="M236 374 C258 398, 282 424, 306 452 C314 462, 322 468, 326 474 L306 470 L298 486 C284 458, 262 426, 232 382 Z"
              fill="url(#ribbonMain)"
              stroke="#C88B9B"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M246 388 C264 414, 282 440, 302 466"
              stroke="#FFF4F7"
              strokeWidth="1.2"
              opacity="0.65"
              fill="none"
            />
          </g>

          {/* ห่วงโบว์ซ้าย */}
          <path
            d="M226 368 C192 338, 136 336, 132 366 C128 394, 180 398, 226 376 Z"
            fill="url(#ribbonMain)"
            stroke="#C68798"
            strokeWidth="1"
          />
          <path
            d="M214 369 C188 352, 152 354, 152 368 C152 380, 184 382, 214 373 Z"
            fill="url(#ribbonShadow)"
            opacity="0.34"
          />

          {/* ห่วงโบว์ขวา */}
          <path
            d="M234 368 C268 338, 324 336, 328 366 C332 394, 280 398, 234 376 Z"
            fill="url(#ribbonMain)"
            stroke="#C68798"
            strokeWidth="1"
          />
          <path
            d="M246 369 C272 352, 308 354, 308 368 C308 380, 276 382, 246 373 Z"
            fill="url(#ribbonShadow)"
            opacity="0.34"
          />

          {/* ปมริบบิ้นตรงกลาง */}
          <rect
            x="217"
            y="357"
            width="26"
            height="24"
            rx="8"
            fill="url(#ribbonMain)"
            stroke="#BD7A8C"
            strokeWidth="1"
          />
          <path
            d="M221 364 Q230 361 239 364"
            stroke="#FFF4F7"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
            fill="none"
          />
        </g>
      </g>
    </svg>
  );
}
