import type { HomeCategory } from "@/lib/home-products";

// Ilustrações originais e genéricas por tipo de aparelho (não reproduzem nenhum modelo ou marca).
// Servem de apoio visual enquanto não há foto com uso autorizado; a legenda deixa claro que é ilustração.

export type IllustrationKind = HomeCategory | "air-fryer-forno";

function Shadow() {
  return <ellipse cx="60" cy="104" rx="40" ry="6" fill="#0F3F4A" opacity="0.12" />;
}

function RobotVacuum() {
  return (
    <>
      <Shadow />
      <ellipse cx="60" cy="74" rx="46" ry="26" fill="#1F2937" />
      <ellipse cx="60" cy="68" rx="46" ry="26" fill="#374151" />
      <ellipse cx="60" cy="66" rx="40" ry="21" fill="#4B5563" />
      <path d="M22 70 A40 21 0 0 0 98 70" stroke="#111827" strokeWidth="3" fill="none" opacity="0.5" />
      <ellipse cx="60" cy="60" rx="12" ry="6.5" fill="#111827" />
      <ellipse cx="60" cy="58.5" rx="9" ry="4.5" fill="#1F2937" />
      <circle cx="60" cy="74" r="3" fill="#BEE7EA" />
      <g stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round">
        <path d="M27 86 l-8 -3 M27 86 l-6 6 M27 86 l2 8 M27 86 l8 4" />
      </g>
      <circle cx="27" cy="86" r="2.2" fill="#6B7280" />
    </>
  );
}

function AirFryer() {
  return (
    <>
      <Shadow />
      <rect x="28" y="20" width="64" height="82" rx="20" fill="#1F2937" />
      <rect x="33" y="24" width="54" height="34" rx="14" fill="#374151" />
      <circle cx="60" cy="40" r="9" fill="#111827" />
      <circle cx="60" cy="40" r="6" fill="#4B5563" />
      <rect x="59" y="33" width="2" height="5" rx="1" fill="#BEE7EA" />
      <rect x="31" y="62" width="58" height="36" rx="12" fill="#111827" />
      <rect x="50" y="72" width="20" height="16" rx="4" fill="#374151" />
      <rect x="54" y="76" width="12" height="2" rx="1" fill="#6B7280" />
    </>
  );
}

function AirFryerOven() {
  return (
    <>
      <Shadow />
      <rect x="18" y="22" width="84" height="80" rx="10" fill="#1F2937" />
      <rect x="24" y="28" width="72" height="16" rx="4" fill="#111827" />
      <rect x="30" y="32" width="18" height="8" rx="2" fill="#0F3F4A" />
      <text x="39" y="38.5" textAnchor="middle" fontSize="6" fill="#BEE7EA" fontFamily="monospace">
        180
      </text>
      <circle cx="62" cy="36" r="2.5" fill="#4B5563" />
      <circle cx="72" cy="36" r="2.5" fill="#4B5563" />
      <circle cx="82" cy="36" r="2.5" fill="#4B5563" />
      <rect x="24" y="50" width="72" height="46" rx="6" fill="#111827" />
      <rect x="29" y="55" width="62" height="36" rx="4" fill="#374151" opacity="0.7" />
      <path d="M33 70 h54 M33 80 h54" stroke="#6B7280" strokeWidth="1.5" />
      <rect x="34" y="58" width="52" height="3" rx="1.5" fill="#9CA3AF" />
    </>
  );
}

function GenericAppliance() {
  return (
    <>
      <Shadow />
      <rect x="30" y="24" width="60" height="78" rx="12" fill="#1F2937" />
      <circle cx="60" cy="50" r="10" fill="#374151" />
      <rect x="44" y="72" width="32" height="6" rx="3" fill="#4B5563" />
    </>
  );
}

export function ProductIllustration({ kind, className }: { kind: IllustrationKind; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Ilustração do tipo de aparelho">
      {kind === "robo-aspirador" ? (
        <RobotVacuum />
      ) : kind === "air-fryer" ? (
        <AirFryer />
      ) : kind === "air-fryer-forno" ? (
        <AirFryerOven />
      ) : (
        <GenericAppliance />
      )}
    </svg>
  );
}
