interface FloorPlanDiagramProps {
  configId: string;
  compact?: boolean;
}

const WALL = '#141B29';
const ROOM_BG = '#F5EAE0';
const BALCONY_BG = '#EBDDD4';
const ACCENT = '#94A3B8';
const LABEL = '#1E293B';

export function FloorPlanDiagram({
  configId,
  compact = false,
}: FloorPlanDiagramProps) {
  const fontSize = compact ? 8.5 : 9.5;
  const subSize = compact ? 7 : 8;

  // STUDIO FLAT (398 sq.ft) — exact match to brochure
  if (configId === 'studio-1rk') {
    return (
      <svg
        viewBox="0 0 320 210"
        className="h-full w-full select-none"
        role="img"
        aria-label="Studio Flat architectural floor plan"
      >
        {/* Top-left Bedroom */}
        <rect x="64" y="16" width="66" height="84" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Bottom-left Bath (protruding left) */}
        <rect x="34" y="100" width="54" height="92" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Passage / C nook between Bath & Living */}
        <rect x="88" y="128" width="42" height="64" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Right Living/Dining + Kitchen */}
        <rect x="130" y="16" width="136" height="176" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />

        {/* Interior partition & door gaps */}
        <line x1="88" y1="100" x2="130" y2="100" stroke={WALL} strokeWidth="3" />
        <line x1="88" y1="128" x2="112" y2="128" stroke={WALL} strokeWidth="3" />

        {/* Bed (Top-left) */}
        <rect x="70" y="22" width="54" height="48" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />
        <rect x="74" y="25" width="21" height="11" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />
        <rect x="99" y="25" width="21" height="11" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />

        {/* Bath fixtures (sink top-left, WC bottom-left) */}
        <ellipse cx="45" cy="118" rx="7" ry="10" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />
        <rect x="40" y="164" width="18" height="14" rx="4" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />

        {/* Living L-Sofa & Coffee Table */}
        <path
          d="M 192 26 H 256 V 92 H 230 V 50 H 192 Z"
          fill="#FFFFFF"
          stroke={ACCENT}
          strokeWidth="1"
        />
        <rect x="206" y="64" width="14" height="24" rx="1" fill="#0C6E81" opacity="0.7" />

        {/* Kitchen Counter (Bottom-right) */}
        <rect x="138" y="170" width="84" height="18" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />
        <rect x="142" y="173" width="22" height="12" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />
        <circle cx="148" cy="177" r="2" fill={WALL} />
        <circle cx="158" cy="177" r="2" fill={WALL} />
        <circle cx="148" cy="182" r="2" fill={WALL} />
        <circle cx="158" cy="182" r="2" fill={WALL} />

        {/* Labels */}
        <text x="97" y="88" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BED ROOM</text>
        <text x="61" y="148" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BATH</text>
        <text x="109" y="162" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>C</text>
        <text x="186" y="102" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>LIVING/DINING</text>
        <text x="172" y="160" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>KITCHEN</text>
      </svg>
    );
  }

  // 1 BHK (Types A, B, C, D) — exact match to brochure
  if (configId.startsWith('1bhk')) {
    return (
      <svg
        viewBox="0 0 320 210"
        className="h-full w-full select-none"
        role="img"
        aria-label={`${configId.toUpperCase()} architectural floor plan`}
      >
        {/* Top-left Bedroom */}
        <rect x="18" y="18" width="76" height="86" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Bottom-left Toilet (indented slightly) */}
        <rect x="30" y="122" width="56" height="62" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Middle Kitchen */}
        <rect x="94" y="18" width="84" height="98" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Bottom-middle C.B. corridor */}
        <rect x="86" y="116" width="60" height="44" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Bottom-middle-right W.C. */}
        <rect x="146" y="138" width="38" height="46" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Top-right Balcony */}
        <rect x="178" y="18" width="122" height="32" fill={BALCONY_BG} stroke={WALL} strokeWidth="3.5" />
        {/* Right Living / Dining */}
        <rect x="178" y="50" width="122" height="134" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />

        {/* Bedroom Bed (left wall) */}
        <rect x="22" y="24" width="44" height="54" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />
        <rect x="25" y="28" width="11" height="20" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />
        <rect x="25" y="52" width="11" height="20" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />

        {/* Kitchen parallel counters */}
        <rect x="98" y="24" width="12" height="72" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
        <rect x="162" y="24" width="12" height="72" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
        <rect x="164" y="28" width="8" height="18" fill="#94A3B8" />
        <rect x="164" y="72" width="8" height="18" fill="#64748B" />

        {/* Toilet & WC fixtures */}
        <rect x="34" y="130" width="14" height="14" rx="2" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
        <ellipse cx="42" cy="172" rx="8" ry="5" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
        <rect x="152" y="148" width="14" height="14" rx="3" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
        <ellipse cx="174" cy="172" rx="6" ry="8" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />

        {/* Balcony seating */}
        <circle cx="240" cy="34" r="5" fill="#0C6E81" opacity="0.7" />
        <rect x="256" y="28" width="12" height="12" rx="2" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1" />
        <rect x="274" y="28" width="12" height="12" rx="2" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1" />

        {/* Living / Dining Sofa & Table */}
        <path
          d="M 252 60 H 292 V 126 H 268 V 82 H 252 Z"
          fill="#FFFFFF"
          stroke={ACCENT}
          strokeWidth="1"
        />
        <rect x="254" y="88" width="8" height="18" fill="#0C6E81" opacity="0.75" />
        <rect x="200" y="144" width="44" height="28" rx="2" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1" />

        {/* Labels */}
        <text x="56" y="96" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BEDROOM</text>
        <text x="58" y="156" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>TOILET</text>
        <text x="136" y="68" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>KITCHEN</text>
        <text x="116" y="144" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>C.B.</text>
        <text x="165" y="164" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>W.C.</text>
        <text x="212" y="38" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BALCONY</text>
        <text x="224" y="114" textAnchor="middle" fontSize={fontSize} fontWeight="700" fill={LABEL}>LIVING/DINING</text>
      </svg>
    );
  }

  // 2 BHK (Types A & B) — exact match to brochure
  return (
    <svg
      viewBox="0 0 320 210"
      className="h-full w-full select-none"
      role="img"
      aria-label={`${configId.toUpperCase()} architectural floor plan`}
    >
      {/* Top-left Bath */}
      <rect x="34" y="18" width="54" height="44" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
      {/* Top-middle C.B. & W.C. */}
      <rect x="88" y="18" width="38" height="44" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
      <rect x="126" y="18" width="36" height="44" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />

      {/* Bottom-left Bedroom */}
      <rect x="14" y="84" width="76" height="106" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
      {/* Bottom-middle-left Kitchen */}
      <rect x="90" y="84" width="72" height="106" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />

      {/* Center-right Living / Dining */}
      <rect x="162" y="18" width="90" height="140" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
      {/* Bottom-center-right Balcony */}
      <rect x="162" y="158" width="90" height="32" fill={BALCONY_BG} stroke={WALL} strokeWidth="3.5" />

      {/* Top-right Lift */}
      <rect x="252" y="18" width="54" height="58" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />
      {/* Bottom-right Study */}
      <rect x="252" y="76" width="54" height="114" fill={ROOM_BG} stroke={WALL} strokeWidth="3.5" />

      {/* Bath & WC fixtures */}
      <ellipse cx="46" cy="36" rx="8" ry="5" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
      <rect x="132" y="24" width="14" height="14" rx="2" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
      <ellipse cx="152" cy="36" rx="5" ry="7" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />

      {/* Bedroom Bed (bottom-left) */}
      <rect x="18" y="128" width="46" height="52" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />
      <rect x="21" y="132" width="11" height="18" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />
      <rect x="21" y="156" width="11" height="18" fill="#CBD5E1" stroke={WALL} strokeWidth="0.8" />

      {/* Kitchen parallel counters */}
      <rect x="94" y="92" width="12" height="72" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
      <rect x="146" y="92" width="12" height="72" fill="#FFFFFF" stroke={WALL} strokeWidth="1" />
      <rect x="148" y="96" width="8" height="18" fill="#94A3B8" />
      <rect x="148" y="138" width="8" height="18" fill="#64748B" />

      {/* Living / Dining Furniture */}
      <rect x="186" y="24" width="42" height="24" rx="2" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1" />
      <path
        d="M 212 88 H 246 V 148 H 224 V 108 H 212 Z"
        fill="#FFFFFF"
        stroke={ACCENT}
        strokeWidth="1"
      />
      <rect x="216" y="114" width="8" height="16" fill="#0C6E81" opacity="0.75" />

      {/* Balcony seating */}
      <circle cx="206" cy="174" r="5" fill="#0C6E81" opacity="0.7" />
      <rect x="172" y="168" width="12" height="12" rx="2" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1" />
      <rect x="228" y="168" width="12" height="12" rx="2" fill="#FFFFFF" stroke={ACCENT} strokeWidth="1" />

      {/* Study bed/desk */}
      <rect x="274" y="100" width="28" height="54" fill="#FFFFFF" stroke={WALL} strokeWidth="1.2" />

      {/* Labels */}
      <text x="61" y="34" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BATH</text>
      <text x="107" y="54" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>C.B.</text>
      <text x="144" y="54" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>W.C.</text>
      <text x="52" y="104" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BEDROOM</text>
      <text x="126" y="138" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>KITCHEN</text>
      <text x="206" y="68" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>LIVING/DINING</text>
      <text x="206" y="185" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>BALCONY</text>
      <text x="279" y="50" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>LIFT</text>
      <text x="279" y="132" textAnchor="middle" fontSize={subSize} fontWeight="700" fill={LABEL}>STUDY</text>
    </svg>
  );
}
