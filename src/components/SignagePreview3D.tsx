import type { LightingOption, MaterialOption, SignageTypeOption } from '../types';

interface SignagePreview3DProps {
  signText: string;
  signageType: SignageTypeOption | string;
  material?: MaterialOption;
  lighting?: LightingOption;
  widthFt?: number | null;
  heightFt?: number | null;
  preferredColor?: string;
  compact?: boolean;
}

export function SignagePreview3D({
  signText,
  signageType,
  material = 'Acrylic',
  lighting = 'Front-Lit LED',
  widthFt = 4,
  heightFt = 2,
  preferredColor = '',
  compact = false,
}: SignagePreview3DProps) {
  const displayText = signText.trim() || 'DREAM';
  const safeW = widthFt && widthFt > 0 ? Math.min(widthFt, 5) : 4;
  const safeH = heightFt && heightFt > 0 ? Math.min(heightFt, 5) : 2;
  const aspectRatio = Math.max(0.55, Math.min(3.2, safeW / safeH));

  const isNeon =
    lighting === 'Neon-Style LED' || signageType === 'LED Neon Sign';
  const isBacklit =
    lighting === 'Backlit / Halo-Lit' || signageType === 'Backlit / Halo-Lit Signage';
  const isNonLit = lighting === 'Non-Illuminated';
  const isFrontLit =
    !isNeon && !isBacklit && !isNonLit;

  const isSteel =
    material === 'Stainless Steel' ||
    material === 'Aluminium / Metal' ||
    signageType === 'Stainless Steel / Metal Letters';
  const isAcp = material === 'ACP Panel' || signageType === 'ACP Sign Board';
  const isLightbox = signageType === 'LED Light Box / Glow Sign';

  const textStyle = (() => {
    if (isNeon) {
      return {
        color: '#FFD7BA',
        textShadow:
          '0 0 8px rgba(244, 119, 53, 0.95), 0 0 22px rgba(244, 119, 53, 0.75), 0 0 42px rgba(244, 119, 53, 0.45)',
      };
    }
    if (isBacklit) {
      return {
        color: isSteel ? '#D4D6D9' : '#2E3035',
        textShadow:
          '0 0 18px rgba(255, 224, 178, 0.9), 0 0 32px rgba(244, 119, 53, 0.55), 0 3px 6px rgba(0, 0, 0, 0.75)',
      };
    }
    if (isNonLit) {
      return {
        color: isSteel ? '#C9CDD2' : '#F5F3EF',
        textShadow: '2px 3px 0px rgba(0,0,0,0.65), 0 8px 16px rgba(0,0,0,0.45)',
      };
    }
    // Front-Lit LED
    return {
      color: '#FFFFFF',
      textShadow:
        '0 0 14px rgba(255, 255, 255, 0.65), 0 0 28px rgba(244, 119, 53, 0.35), 0 3px 0 rgba(20, 21, 24, 0.9)',
    };
  })();

  const boardClass = isLightbox
    ? 'bg-[#2C2F33] border-2 border-white/60 shadow-[0_0_32px_rgba(255,255,255,0.18)]'
    : isAcp
    ? 'bg-gradient-to-br from-[#2B2E33] via-[#202124] to-[#17181B] border border-white/15'
    : 'bg-gradient-to-br from-[#25272A] to-[#1A1B1E] border border-white/10';

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-[#16171A] signage-grid-pattern border border-white/10 ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      {/* Architectural ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: isNonLit
            ? 'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.06), transparent 65%)'
            : 'radial-gradient(circle at 50% 45%, rgba(244,119,53,0.16), transparent 68%)',
        }}
      />

      {/* Scaled Signage Panel */}
      <div className="relative flex min-h-[210px] items-center justify-center py-4">
        <div
          className={`relative flex items-center justify-center rounded-lg px-6 py-6 transition-all duration-300 shadow-2xl ${boardClass}`}
          style={{
            width: '100%',
            maxWidth: aspectRatio >= 1 ? '400px' : `${Math.round(240 * aspectRatio)}px`,
            aspectRatio: `${aspectRatio}`,
            minHeight: '130px',
            maxHeight: '240px',
            transform: 'perspective(900px) rotateX(4deg) rotateY(-5deg)',
          }}
        >
          {/* Mounting corner pins for architectural realism */}
          <span
            aria-hidden="true"
            className="absolute left-3 top-3 h-1.5 w-1.5 rounded-full bg-white/30"
          />
          <span
            aria-hidden="true"
            className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-white/30"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-white/30"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-white/30"
          />

          {isAcp && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/10"
            />
          )}

          <div className="relative z-10 text-center">
            <p
              className={`font-display font-extrabold tracking-tight break-words transition-all duration-200 ${
                displayText.length > 14
                  ? 'text-xl sm:text-2xl'
                  : displayText.length > 8
                  ? 'text-2xl sm:text-3xl'
                  : 'text-3xl sm:text-4xl'
              }`}
              style={textStyle}
            >
              {displayText}
            </p>
            {preferredColor.trim() && (
              <p className="mt-2 text-[11px] font-medium text-[#A7A9AC]">
                Tone: {preferredColor.trim()}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Dimension & Mode Legend */}
      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-[#A7A9AC]">
        <span>
          {signageType} · {isFrontLit ? 'Front-Lit' : lighting}
        </span>
        <span className="font-mono-tabular text-[#F5F3EF]">
          {safeW} ft × {safeH} ft
        </span>
      </div>
    </div>
  );
}

interface WorkSpecimenVisualProps {
  styleType: 'backlit-halo' | 'lightbox-glow' | 'outdoor-building' | 'flex-printed';
  label: string;
}

export function WorkSpecimenVisual({ styleType, label }: WorkSpecimenVisualProps) {
  if (styleType === 'backlit-halo') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#1D1F22] p-6 signage-grid-pattern">
        <div className="rounded-lg border border-white/10 bg-[#26282C] px-8 py-6 shadow-xl">
          <p
            className="font-display text-3xl font-extrabold tracking-wider text-[#222428]"
            style={{
              textShadow:
                '0 0 18px rgba(244,119,53,0.95), 0 0 34px rgba(255,215,170,0.65), 0 2px 3px rgba(0,0,0,0.85)',
            }}
          >
            HALO 3D
          </p>
        </div>
        <span className="mt-3 text-xs tracking-wide text-[#A7A9AC]">{label}</span>
      </div>
    );
  }

  if (styleType === 'lightbox-glow') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#202124] p-6">
        <div
          className="flex w-56 flex-col items-center justify-center rounded-md border-2 border-[#E5E7EB] bg-[#F5F3EF] px-5 py-6 text-center"
          style={{ boxShadow: '0 0 36px rgba(255, 255, 255, 0.22)' }}
        >
          <span className="font-display text-lg font-extrabold tracking-tight text-[#202124]">
            ILLUMINATED
          </span>
          <span className="mt-0.5 text-xs font-semibold text-[#F47735]">
            BACKLIT LIGHT BOX
          </span>
        </div>
        <span className="mt-3 text-xs tracking-wide text-[#A7A9AC]">{label}</span>
      </div>
    );
  }

  if (styleType === 'outdoor-building') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#292B2E] to-[#1A1B1E] p-6">
        <div className="grid grid-cols-6 gap-1.5 opacity-25" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-5 rounded-sm bg-[#A7A9AC]/40" />
          ))}
        </div>
        <div className="my-2 border-y border-white/15 bg-[#202124] px-5 py-4 text-center">
          <p className="font-display text-xl font-bold tracking-wide text-white">
            COMMERCIAL FACADE
          </p>
          <p className="mt-1 text-xs text-[#F47735]">Exterior Architectural Signage</p>
        </div>
        <span className="text-xs tracking-wide text-[#A7A9AC]">{label}</span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#242629] p-6 signage-grid-pattern">
      <div className="w-full max-w-[260px] rounded border border-[#F47735]/40 bg-[#F5F3EF] p-4 text-center shadow-lg">
        <div className="border border-[#202124]/15 px-3 py-4">
          <p className="font-display text-lg font-bold text-[#202124]">LARGE-FORMAT PRINT</p>
          <p className="mt-1 text-xs text-[#4A4D52]">UV-Calibrated Flex &amp; Frame</p>
        </div>
      </div>
      <span className="mt-3 text-xs tracking-wide text-[#A7A9AC]">{label}</span>
    </div>
  );
}
