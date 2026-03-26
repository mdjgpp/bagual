import { CSSProperties } from 'react';

interface FigTreeProps {
  isSpeaking?: boolean;
  isListening?: boolean;
  size?: number;
  label?: string;
}

// ── Circuit trace — neon right-angle energy line ──────────────────
function Circuit({ d, dur = 3, delay = 0, w = 1.2 }: {
  d: string; dur?: number; delay?: number; w?: number;
}) {
  return (
    <path
      className="ftree-circuit"
      d={d}
      stroke="#44FF88"
      strokeWidth={w}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      fill="none"
      style={{ '--cir-dur': `${dur}s`, '--cir-delay': `${delay}s` } as CSSProperties}
    />
  );
}

// ── Junction node — pulsing neon dot ─────────────────────────────
function Node({ x, y, delay = 0, r = 2.8 }: {
  x: number; y: number; delay?: number; r?: number;
}) {
  return (
    <circle
      className="ftree-node"
      cx={x} cy={y} r={r}
      fill="#44FF88"
      style={{ '--node-delay': `${delay}s` } as CSSProperties}
    />
  );
}

// ── Fig leaf — 3-lobe with neon vein ────────────────────────────
function Leaf({ x, y, sc = 1, r = 0, color = '#1B4332', delay = 0 }: {
  x: number; y: number; sc?: number; r?: number; color?: string; delay?: number;
}) {
  return (
    <g
      className="ftree-leaf"
      transform={`translate(${x},${y}) rotate(${r}) scale(${sc})`}
      style={{ '--leaf-delay': `${delay}s` } as CSSProperties}
    >
      {/* Main 3-lobe leaf body */}
      <path
        d="M0,4 C-5,2,-11,-2,-13,-10
           C-15,-18,-11,-24,-6,-22
           C-7,-27,-4,-33,0,-35
           C4,-33,7,-27,6,-22
           C11,-24,15,-18,13,-10
           C11,-2,5,2,0,4Z"
        fill={color}
      />
      {/* Neon edge outline — bioluminescent rim */}
      <path
        d="M0,3 C-4,1,-10,-2,-12,-9
           C-14,-16,-10,-22,-6,-20
           C-7,-25,-4,-30,0,-32
           C4,-30,7,-25,6,-20
           C10,-22,14,-16,12,-9
           C10,-2,4,1,0,3Z"
        fill="none"
        stroke="rgba(68,255,136,0.18)"
        strokeWidth="0.9"
      />
      {/* Central neon vein */}
      <path
        d="M0,3 L0,-32"
        stroke="rgba(68,255,136,0.22)"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
      {/* Lateral veins — organic shadow */}
      <path
        d="M-1,-13 L-7,-20  M1,-13 L7,-20
           M-1,-8  L-7,-13  M1,-8  L7,-13"
        stroke="rgba(0,0,0,0.20)"
        strokeWidth="0.55"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────────
export default function FigTree({
  isSpeaking = false,
  isListening = false,
  size = 300,
  label,
}: FigTreeProps) {
  const state = isSpeaking ? 'speaking' : isListening ? 'listening' : 'idle';

  const C1 = '#1B4332'; // Verde Serra Gaúcha
  const C2 = '#2D5A27'; // Verde Erva-Mate
  const C3 = '#122B1E'; // Sombra profunda

  return (
    <div className={`ftree-wrap ftree--${state}`} style={{ width: size }}>
      <svg
        viewBox="0 0 320 420"
        style={{ width: '100%', height: 'auto', overflow: 'visible' }}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        {/* ── Ambient neon base halo ──────────────── */}
        <ellipse cx="160" cy="412" rx="120" ry="22" fill="rgba(57,255,117,0.07)" />
        <ellipse cx="160" cy="408" rx="80"  ry="11" fill="rgba(57,255,117,0.06)" />

        {/* ── Ground shadow ───────────────────────── */}
        <ellipse cx="160" cy="406" rx="76" ry="9" fill="#010603" opacity="0.75" />

        {/* ── Root buttresses ─────────────────────── */}
        <path d="M116,404 C112,382,114,362,120,350" stroke="#221205" strokeWidth="15" strokeLinecap="round"/>
        <path d="M204,404 C208,382,206,362,200,350" stroke="#221205" strokeWidth="15" strokeLinecap="round"/>
        <path d="M130,406 C128,388,130,370,134,358" stroke="#2E1808" strokeWidth="9"  strokeLinecap="round"/>
        <path d="M190,406 C192,388,190,370,186,358" stroke="#2E1808" strokeWidth="9"  strokeLinecap="round"/>
        <path d="M143,407 C142,393,144,380,147,368" stroke="#3A2009" strokeWidth="6"  strokeLinecap="round"/>
        <path d="M177,407 C178,393,176,380,173,368" stroke="#3A2009" strokeWidth="6"  strokeLinecap="round"/>

        {/* ── TRUNK ───────────────────────────────── */}
        <g className="ftree-trunk">
          {/* Deep core shadow */}
          <path
            d="M118,404 C115,375,116,348,120,322
               C124,296,129,276,133,256
               C137,236,140,218,142,200
               C144,182,147,167,149,156"
            stroke="#150C02" strokeWidth="32" strokeLinecap="round"
          />
          {/* Main body — dark earthy brown */}
          <path
            d="M132,404 C129,375,130,348,134,322
               C138,296,143,276,146,256
               C149,236,152,218,154,200
               C156,182,158,167,160,156"
            stroke="#3A1F07" strokeWidth="28" strokeLinecap="round"
          />
          {/* Right flank — warm brown */}
          <path
            d="M188,404 C192,375,190,348,186,322
               C182,296,177,276,174,256
               C171,236,168,218,166,200
               C164,182,162,167,160,156"
            stroke="#4E2B0C" strokeWidth="22" strokeLinecap="round"
          />
          {/* Left edge — reflected light */}
          <path
            d="M138,395 C135,368,136,343,140,318
               C144,293,149,273,152,254
               C155,235,157,218,158,201
               C159,184,160,170,161,159"
            stroke="#633618" strokeWidth="7" strokeLinecap="round" opacity="0.45"
          />
          {/* Tech metallic sheen — very thin bright edge */}
          <path
            d="M152,388 C150,362,151,337,154,313
               C157,289,161,270,163,251
               C165,232,166,215,166,199
               C166,183,165,170,164,160"
            stroke="#8B5020" strokeWidth="2.5" strokeLinecap="round" opacity="0.35"
          />
          {/* Neon rim light on trunk right edge */}
          <path
            d="M183,380 C186,355,184,330,181,306
               C178,282,174,263,171,244
               C168,225,166,209,165,194"
            stroke="rgba(68,255,136,0.08)" strokeWidth="2" strokeLinecap="round"
          />

          {/* ── Bark texture grooves ─── */}
          <path d="M124,382 C128,375,130,368,127,361" stroke="#0E0701" strokeWidth="2.8" strokeLinecap="round" opacity="0.55"/>
          <path d="M148,360 C144,353,142,346,145,339" stroke="#0E0701" strokeWidth="2.2" strokeLinecap="round" opacity="0.50"/>
          <path d="M128,334 C132,327,134,320,131,313" stroke="#0E0701" strokeWidth="2.2" strokeLinecap="round" opacity="0.45"/>
          <path d="M155,318 C151,311,149,304,152,297" stroke="#0E0701" strokeWidth="2.2" strokeLinecap="round" opacity="0.45"/>
          <path d="M136,292 C140,285,142,278,139,271" stroke="#0E0701" strokeWidth="2.0" strokeLinecap="round" opacity="0.45"/>
          <path d="M158,275 C154,268,152,261,155,254" stroke="#0E0701" strokeWidth="2.0" strokeLinecap="round" opacity="0.40"/>
          <path d="M144,248 C148,241,150,234,147,227" stroke="#0E0701" strokeWidth="2.0" strokeLinecap="round" opacity="0.45"/>
          <path d="M160,232 C156,225,154,218,157,211" stroke="#0E0701" strokeWidth="2.0" strokeLinecap="round" opacity="0.40"/>
          <path d="M150,206 C154,199,156,192,153,185" stroke="#0E0701" strokeWidth="1.8" strokeLinecap="round" opacity="0.38"/>
          <path d="M162,188 C158,181,156,174,159,167" stroke="#0E0701" strokeWidth="1.8" strokeLinecap="round" opacity="0.35"/>
        </g>

        {/* ── CIRCUIT LINES — neon energy flow ──── */}
        <g className="ftree-circuits">
          {/* Main trunk spine — travels up center with right-angle bends */}
          <Circuit d="M160,402 L160,348 L153,348 L153,295 L167,295 L167,244 L157,244 L157,193 L163,193 L163,158" dur={3.0} delay={0.0}/>
          {/* Secondary trunk trace */}
          <Circuit d="M156,385 L156,330 L164,330 L164,278 L154,278 L154,227 L161,227 L161,175" dur={3.8} delay={1.2} w={0.9}/>

          {/* Left far branch circuit */}
          <Circuit d="M153,295 L118,295 L118,248 L76,248 L76,200 L54,200 L54,168" dur={2.4} delay={0.3}/>
          {/* Left branch circuit */}
          <Circuit d="M157,244 L126,244 L126,202 L92,202 L92,160 L74,160" dur={2.1} delay={1.0} w={0.9}/>
          {/* Left-center branch circuit */}
          <Circuit d="M157,193 L136,193 L136,160 L112,160 L112,118 L96,118" dur={1.9} delay={0.5} w={0.85}/>

          {/* Right far branch circuit */}
          <Circuit d="M167,295 L202,295 L202,248 L244,248 L244,200 L266,200 L266,168" dur={2.4} delay={0.7}/>
          {/* Right branch circuit */}
          <Circuit d="M163,244 L194,244 L194,202 L230,202 L230,160 L248,160" dur={2.1} delay={0.2} w={0.9}/>
          {/* Right-center branch circuit */}
          <Circuit d="M163,193 L184,193 L184,160 L210,160 L210,118 L226,118" dur={1.9} delay={1.4} w={0.85}/>

          {/* Center top */}
          <Circuit d="M163,158 L163,112 L152,112 L152,74 L162,74 L162,38" dur={1.7} delay={0.6} w={0.85}/>
          {/* Secondary center */}
          <Circuit d="M161,130 L170,130 L170,90 L158,90 L158,52" dur={2.0} delay={1.8} w={0.75}/>

          {/* ── Junction nodes ── */}
          <Node x={160} y={348} delay={0.1}  r={2.8}/>
          <Node x={153} y={295} delay={0.4}  r={3.2}/>
          <Node x={167} y={295} delay={0.5}  r={3.2}/>
          <Node x={157} y={244} delay={0.8}  r={2.8}/>
          <Node x={163} y={244} delay={0.9}  r={2.8}/>
          <Node x={157} y={193} delay={1.1}  r={2.6}/>
          <Node x={163} y={193} delay={1.2}  r={2.6}/>
          <Node x={163} y={158} delay={1.4}  r={3.5}/>
          <Node x={118} y={248} delay={0.5}  r={2.4}/>
          <Node x={76}  y={200} delay={0.9}  r={2.4}/>
          <Node x={202} y={248} delay={0.6}  r={2.4}/>
          <Node x={244} y={200} delay={1.0}  r={2.4}/>
          <Node x={112} y={160} delay={1.3}  r={2.2}/>
          <Node x={210} y={160} delay={1.3}  r={2.2}/>
          <Node x={152} y={112} delay={1.5}  r={2.6}/>
          <Node x={162} y={74}  delay={1.7}  r={2.8}/>
        </g>

        {/* ── CROWN ───────────────────────────────── */}
        <g className="ftree-crown">

          {/* ── Far Left ── */}
          <path d="M147,262 C130,242,106,224,74,200" stroke="#2A1406" strokeWidth="16" strokeLinecap="round"/>
          <path d="M74,200  C52,183,34,170,18,158"   stroke="#3A1F08" strokeWidth="11" strokeLinecap="round"/>
          <path d="M74,200  C60,181,46,166,32,150"   stroke="#4A2A0E" strokeWidth="7"  strokeLinecap="round"/>
          <path d="M74,200  C58,183,46,168,38,154"   stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={15}  y={151} sc={1.55} r={-28} color={C1} delay={0.20}/>
          <Leaf x={28}  y={142} sc={1.35} r={-55} color={C2} delay={0.85}/>
          <Leaf x={8}   y={140} sc={1.25} r={-12} color={C3} delay={1.40}/>
          <Leaf x={40}  y={148} sc={1.45} r={-75} color={C1} delay={0.55}/>
          <Leaf x={48}  y={140} sc={1.15} r={20}  color={C2} delay={1.80}/>
          <Leaf x={24}  y={156} sc={1.20} r={-40} color={C3} delay={0.72}/>
          <Leaf x={36}  y={135} sc={1.05} r={-62} color={C1} delay={1.22}/>
          <Leaf x={52}  y={152} sc={1.20} r={10}  color={C2} delay={0.40}/>
          <Leaf x={44}  y={130} sc={1.00} r={-46} color={C3} delay={1.62}/>

          {/* ── Left ── */}
          <path d="M150,228 C135,208,116,186,88,162" stroke="#2A1406" strokeWidth="14" strokeLinecap="round"/>
          <path d="M88,162  C72,145,56,130,40,115"   stroke="#3A1F08" strokeWidth="10" strokeLinecap="round"/>
          <path d="M88,162  C78,142,68,122,60,104"   stroke="#4A2A0E" strokeWidth="7"  strokeLinecap="round"/>
          <path d="M88,162  C80,144,74,126,68,110"   stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={37}  y={111} sc={1.60} r={-23} color={C1} delay={0.50}/>
          <Leaf x={52}  y={102} sc={1.40} r={-50} color={C2} delay={1.15}/>
          <Leaf x={30}  y={100} sc={1.30} r={15}  color={C3} delay={0.30}/>
          <Leaf x={62}  y={110} sc={1.20} r={-80} color={C1} delay={1.55}/>
          <Leaf x={66}  y={99}  sc={1.45} r={8}   color={C2} delay={0.80}/>
          <Leaf x={72}  y={95}  sc={1.15} r={36}  color={C3} delay={1.90}/>
          <Leaf x={46}  y={96}  sc={1.25} r={-20} color={C1} delay={1.30}/>
          <Leaf x={58}  y={89}  sc={1.05} r={-36} color={C2} delay={0.95}/>

          {/* ── Left-Centre ── */}
          <path d="M153,204 C143,180,130,155,115,125" stroke="#2A1406" strokeWidth="12" strokeLinecap="round"/>
          <path d="M115,125 C104,104,92,84,78,62"     stroke="#3A1F08" strokeWidth="8"  strokeLinecap="round"/>
          <path d="M115,125 C122,104,128,84,130,65"   stroke="#4A2A0E" strokeWidth="8"  strokeLinecap="round"/>
          <path d="M115,125 C108,104,103,82,100,62"   stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={76}  y={58}  sc={1.65} r={8}   color={C1} delay={1.42}/>
          <Leaf x={88}  y={50}  sc={1.45} r={-24} color={C2} delay={0.62}/>
          <Leaf x={68}  y={52}  sc={1.25} r={32}  color={C3} delay={1.72}/>
          <Leaf x={100} y={58}  sc={1.55} r={-8}  color={C1} delay={0.27}/>
          <Leaf x={110} y={48}  sc={1.35} r={22}  color={C2} delay={1.07}/>
          <Leaf x={96}  y={44}  sc={1.40} r={4}   color={C3} delay={0.47}/>
          <Leaf x={128} y={61}  sc={1.50} r={-14} color={C1} delay={1.67}/>
          <Leaf x={134} y={52}  sc={1.25} r={12}  color={C2} delay={0.92}/>
          <Leaf x={120} y={43}  sc={1.15} r={-30} color={C3} delay={1.37}/>

          {/* ── Centre ── */}
          <path d="M158,188 C156,164,153,137,150,110" stroke="#2A1406" strokeWidth="11" strokeLinecap="round"/>
          <path d="M150,110 C146,86,140,62,133,38"    stroke="#3A1F08" strokeWidth="8"  strokeLinecap="round"/>
          <path d="M150,110 C155,86,160,62,164,38"    stroke="#4A2A0E" strokeWidth="8"  strokeLinecap="round"/>
          <path d="M150,110 C148,86,146,62,144,38"    stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={130} y={34}  sc={1.70} r={6}   color={C1} delay={0.77}/>
          <Leaf x={144} y={26}  sc={1.50} r={-20} color={C2} delay={1.32}/>
          <Leaf x={120} y={28}  sc={1.30} r={30}  color={C3} delay={0.22}/>
          <Leaf x={162} y={34}  sc={1.60} r={-12} color={C1} delay={1.52}/>
          <Leaf x={170} y={26}  sc={1.40} r={24}  color={C2} delay={0.67}/>
          <Leaf x={150} y={22}  sc={1.45} r={2}   color={C3} delay={1.12}/>
          <Leaf x={136} y={42}  sc={1.20} r={16}  color={C1} delay={1.87}/>
          <Leaf x={158} y={42}  sc={1.25} r={-26} color={C2} delay={0.52}/>
          <Leaf x={144} y={18}  sc={1.35} r={-5}  color={C3} delay={1.27}/>

          {/* ── Right-Centre ── */}
          <path d="M164,202 C176,178,192,154,210,124" stroke="#2A1406" strokeWidth="12" strokeLinecap="round"/>
          <path d="M210,124 C222,104,236,82,250,62"   stroke="#3A1F08" strokeWidth="8"  strokeLinecap="round"/>
          <path d="M210,124 C202,104,198,82,194,62"   stroke="#4A2A0E" strokeWidth="8"  strokeLinecap="round"/>
          <path d="M210,124 C218,104,222,82,224,64"   stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={248} y={58}  sc={1.65} r={-8}  color={C1} delay={0.97}/>
          <Leaf x={260} y={50}  sc={1.45} r={24}  color={C2} delay={0.47}/>
          <Leaf x={238} y={52}  sc={1.25} r={-32} color={C3} delay={1.57}/>
          <Leaf x={192} y={58}  sc={1.55} r={8}   color={C1} delay={1.22}/>
          <Leaf x={186} y={48}  sc={1.35} r={-22} color={C2} delay={0.67}/>
          <Leaf x={200} y={44}  sc={1.40} r={-4}  color={C3} delay={1.87}/>
          <Leaf x={222} y={60}  sc={1.50} r={16}  color={C1} delay={0.37}/>
          <Leaf x={230} y={50}  sc={1.25} r={32}  color={C2} delay={1.02}/>
          <Leaf x={212} y={42}  sc={1.15} r={-12} color={C3} delay={1.47}/>

          {/* ── Right ── */}
          <path d="M168,226 C185,205,208,184,234,160" stroke="#2A1406" strokeWidth="14" strokeLinecap="round"/>
          <path d="M234,160 C250,143,266,128,282,112" stroke="#3A1F08" strokeWidth="10" strokeLinecap="round"/>
          <path d="M234,160 C244,140,252,122,258,104" stroke="#4A2A0E" strokeWidth="7"  strokeLinecap="round"/>
          <path d="M234,160 C240,142,246,124,250,108" stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={280} y={108} sc={1.60} r={28}  color={C1} delay={0.37}/>
          <Leaf x={292} y={100} sc={1.40} r={54}  color={C2} delay={0.82}/>
          <Leaf x={272} y={98}  sc={1.30} r={-6}  color={C3} delay={1.37}/>
          <Leaf x={256} y={100} sc={1.45} r={2}   color={C2} delay={1.52}/>
          <Leaf x={264} y={90}  sc={1.15} r={-32} color={C1} delay={0.47}/>
          <Leaf x={248} y={90}  sc={1.30} r={26}  color={C3} delay={1.02}/>
          <Leaf x={272} y={110} sc={1.15} r={46}  color={C1} delay={1.92}/>

          {/* ── Far Right ── */}
          <path d="M170,258 C190,238,218,218,248,196" stroke="#2A1406" strokeWidth="16" strokeLinecap="round"/>
          <path d="M248,196 C268,180,286,168,306,156" stroke="#3A1F08" strokeWidth="11" strokeLinecap="round"/>
          <path d="M248,196 C260,177,268,162,274,146" stroke="#4A2A0E" strokeWidth="7"  strokeLinecap="round"/>
          <path d="M248,196 C256,178,262,162,266,148" stroke="#4A2A0E" strokeWidth="6"  strokeLinecap="round"/>
          <Leaf x={304} y={152} sc={1.50} r={34}  color={C1} delay={0.87}/>
          <Leaf x={316} y={144} sc={1.30} r={60}  color={C2} delay={1.27}/>
          <Leaf x={296} y={142} sc={1.15} r={24}  color={C3} delay={0.57}/>
          <Leaf x={272} y={142} sc={1.40} r={18}  color={C1} delay={1.07}/>
          <Leaf x={280} y={133} sc={1.20} r={44}  color={C2} delay={1.67}/>
          <Leaf x={262} y={148} sc={1.25} r={10}  color={C3} delay={0.27}/>

          {/* ── Crown junction — dense foliage ── */}
          <Leaf x={140} y={172} sc={1.35} r={-48} color={C2} delay={1.67}/>
          <Leaf x={178} y={168} sc={1.25} r={48}  color={C1} delay={0.17}/>
          <Leaf x={158} y={162} sc={1.45} r={0}   color={C3} delay={1.12}/>
          <Leaf x={148} y={158} sc={1.15} r={-26} color={C1} delay={0.52}/>
          <Leaf x={170} y={156} sc={1.25} r={30}  color={C2} delay={1.77}/>
          <Leaf x={138} y={182} sc={1.20} r={-62} color={C3} delay={0.97}/>
          <Leaf x={184} y={178} sc={1.15} r={58}  color={C1} delay={1.42}/>
          <Leaf x={154} y={150} sc={1.10} r={-14} color={C2} delay={0.32}/>
          <Leaf x={166} y={148} sc={1.20} r={18}  color={C3} delay={1.57}/>

        </g>
      </svg>

      {label && (
        <p style={{
          textAlign: 'center',
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.30em',
          color: 'var(--c-text3)',
          textTransform: 'uppercase',
          marginTop: 6,
        }}>
          {label}
        </p>
      )}
    </div>
  );
}
