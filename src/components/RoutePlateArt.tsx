import type { MotifKey } from '../data/tours';

interface RoutePlateArtProps {
  motif: MotifKey;
  index?: string;
  tone?: 'linen' | 'teal';
  className?: string;
}

/**
 * Editorial survey-plate linework diagrams for route cards without dedicated photos.
 * Drawn as subtle monoline architectural/coastal motifs evoking Mumbai field maps.
 */
export function RoutePlateArt({
  motif,
  index,
  tone = 'linen',
  className = '',
}: RoutePlateArtProps) {
  const isTeal = tone === 'teal';
  const stroke = isTeal ? 'rgba(248, 245, 238, 0.42)' : 'rgba(18, 65, 63, 0.45)';
  const accent = isTeal ? '#D99B26' : '#12413F';
  const grid = isTeal ? 'rgba(248, 245, 238, 0.08)' : 'rgba(18, 65, 63, 0.07)';
  const bg = isTeal ? 'bg-[#0F3836]' : 'bg-[#EFECE4]';

  return (
    <div
      className={`relative overflow-hidden ${bg} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle survey grid */}
        <path
          d="M0 55H360M0 110H360M0 165H360M90 0V220M180 0V220M270 0V220"
          stroke={grid}
          strokeWidth="1"
        />

        {motif === 'rail' && (
          <g>
            <path d="M24 148C98 148 118 92 192 92C258 92 288 64 338 64" stroke={stroke} strokeWidth="2" />
            <path d="M24 160C104 160 124 104 196 104C262 104 292 76 338 76" stroke={stroke} strokeWidth="1" strokeDasharray="4 5" />
            <rect x="64" y="132" width="10" height="10" rx="1" stroke={accent} strokeWidth="1.5" fill="none" />
            <circle cx="192" cy="92" r="5" fill={accent} />
            <circle cx="290" cy="68" r="4" stroke={accent} strokeWidth="1.5" fill={isTeal ? '#0F3836' : '#EFECE4'} />
            <path d="M180 120V165M170 165H190" stroke={stroke} strokeWidth="1.2" />
            <line x1="120" y1="120" x2="132" y2="120" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {motif === 'bazaar' && (
          <g>
            <path d="M40 168H320" stroke={stroke} strokeWidth="1.2" />
            <path d="M58 168V96H118V168M128 168V74H208V168M218 168V104H284V168" stroke={stroke} strokeWidth="1.4" />
            <path d="M54 96L88 68L122 96M122 74L168 48L214 74M212 104L251 80L290 104" stroke={accent} strokeWidth="1.4" />
            <path d="M72 132H104M146 112H190M146 132H190M234 134H268" stroke={stroke} strokeWidth="1.2" />
            <path d="M40 182C98 182 140 176 200 180C258 184 290 178 320 178" stroke={accent} strokeWidth="1.4" strokeDasharray="3 4" />
          </g>
        )}

        {motif === 'fort' && (
          <g>
            <circle cx="180" cy="122" r="64" stroke={stroke} strokeWidth="1.4" strokeDasharray="5 5" />
            <circle cx="180" cy="122" r="40" stroke={accent} strokeWidth="1.5" />
            <path d="M76 168H284" stroke={stroke} strokeWidth="1.2" />
            <path d="M126 168V108C126 78 150 58 180 58C210 58 234 78 234 108V168" stroke={stroke} strokeWidth="1.5" />
            <line x1="180" y1="36" x2="180" y2="168" stroke={stroke} strokeWidth="1" strokeDasharray="2 4" />
            <circle cx="180" cy="122" r="4" fill={accent} />
          </g>
        )}

        {motif === 'cst' && (
          <g>
            <path d="M62 170H298" stroke={stroke} strokeWidth="1.2" />
            <path d="M98 170V116C98 92 114 78 130 78C146 78 162 92 162 116V170" stroke={stroke} strokeWidth="1.4" />
            <path d="M198 170V116C198 92 214 78 230 78C246 78 262 92 262 116V170" stroke={stroke} strokeWidth="1.4" />
            <path d="M150 170V84C150 54 164 38 180 38C196 38 210 54 210 84V170" stroke={accent} strokeWidth="1.6" />
            <circle cx="180" cy="78" r="9" stroke={accent} strokeWidth="1.4" />
          </g>
        )}

        {motif === 'workshops' && (
          <g>
            <rect x="64" y="88" width="68" height="80" stroke={stroke} strokeWidth="1.4" />
            <rect x="148" y="64" width="76" height="104" stroke={stroke} strokeWidth="1.4" />
            <rect x="240" y="96" width="56" height="72" stroke={stroke} strokeWidth="1.4" />
            <path d="M84 128H112M84 144H112" stroke={accent} strokeWidth="1.4" />
            <circle cx="186" cy="112" r="20" stroke={accent} strokeWidth="1.5" />
            <path d="M186 92V132M166 112H206" stroke={stroke} strokeWidth="1" />
            <path d="M40 168H320" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {motif === 'art' && (
          <g>
            <path d="M68 168V92L116 64L164 92V168" stroke={stroke} strokeWidth="1.4" />
            <path d="M188 168V66H284V168" stroke={stroke} strokeWidth="1.4" />
            <circle cx="236" cy="114" r="26" stroke={accent} strokeWidth="1.5" />
            <path d="M210 114C224 98 248 98 262 114C248 130 224 130 210 114Z" stroke={stroke} strokeWidth="1.2" />
            <path d="M88 168V122C88 106 102 96 116 96C130 96 144 106 144 122V168" stroke={accent} strokeWidth="1.4" />
            <path d="M40 168H320" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {motif === 'shore' && (
          <g>
            <path d="M20 132C78 120 132 146 196 132C256 118 300 138 340 128" stroke={accent} strokeWidth="1.6" />
            <path d="M20 152C82 140 136 166 200 152C260 138 304 158 340 148" stroke={stroke} strokeWidth="1.2" />
            <path d="M20 172C86 162 142 184 206 172C264 160 306 178 340 168" stroke={stroke} strokeWidth="1" strokeDasharray="4 4" />
            <path d="M140 100A40 40 0 0 1 220 100" stroke={accent} strokeWidth="1.5" />
            <line x1="88" y1="100" x2="272" y2="100" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {motif === 'antiques' && (
          <g>
            <circle cx="180" cy="108" r="46" stroke={stroke} strokeWidth="1.4" />
            <circle cx="180" cy="108" r="34" stroke={accent} strokeWidth="1.4" strokeDasharray="3 4" />
            <path d="M180 78V108L200 120" stroke={accent} strokeWidth="1.6" />
            <path d="M96 168H264M112 168V150H248V168" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}

        {motif === 'boats' && (
          <g>
            <path d="M88 126H272L244 152H116L88 126Z" stroke={accent} strokeWidth="1.6" />
            <line x1="180" y1="62" x2="180" y2="126" stroke={stroke} strokeWidth="1.4" />
            <path d="M180 68L238 118H180" stroke={stroke} strokeWidth="1.2" />
            <path d="M36 168C96 156 144 180 206 168C258 158 296 172 324 166" stroke={stroke} strokeWidth="1.2" />
          </g>
        )}
      </svg>

      {index && (
        <span
          className={`absolute top-4 left-5 text-xs font-medium tracking-wider tabular-nums ${
            isTeal ? 'text-[#F8F5EE]/70' : 'text-[#525B57]'
          }`}
        >
          Route {index}
        </span>
      )}
    </div>
  );
}
