const LaptopSVG = ({ color = "#2563eb" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="30" y="10" width="140" height="90" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="36" y="16" width="128" height="78" rx="3" fill={color} opacity=".12"/>
    <rect x="40" y="20" width="120" height="70" rx="2" fill="#1e293b"/>
    <rect x="44" y="24" width="112" height="62" rx="1" fill={color} opacity=".08"/>
    <line x1="44" y1="40" x2="156" y2="40" stroke={color} strokeWidth="1.5" opacity=".3"/>
    <line x1="44" y1="52" x2="140" y2="52" stroke={color} strokeWidth="1.5" opacity=".2"/>
    <line x1="44" y1="62" x2="130" y2="62" stroke={color} strokeWidth="1.5" opacity=".2"/>
    <rect x="44" y="72" width="40" height="8" rx="2" fill={color} opacity=".25"/>
    <rect x="88" y="72" width="24" height="8" rx="2" fill={color} opacity=".15"/>
    <rect x="10" y="100" width="180" height="10" rx="3" fill="#cbd5e1"/>
    <rect x="80" y="108" width="40" height="6" rx="2" fill="#94a3b8"/>
    <rect x="10" y="118" width="180" height="4" rx="2" fill="#e2e8f0"/>
  </svg>
);

const DesktopSVG = ({ color = "#2563eb" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="20" y="8" width="160" height="100" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="27" y="15" width="146" height="86" rx="3" fill="#1e293b"/>
    <rect x="31" y="19" width="138" height="78" rx="2" fill={color} opacity=".07"/>
    <rect x="38" y="26" width="60" height="4" rx="2" fill={color} opacity=".3"/>
    <rect x="38" y="34" width="124" height="2" rx="1" fill="#334155"/>
    <rect x="38" y="40" width="40" height="30" rx="3" fill={color} opacity=".15"/>
    <rect x="84" y="40" width="40" height="30" rx="3" fill={color} opacity=".1"/>
    <rect x="130" y="40" width="32" height="30" rx="3" fill={color} opacity=".08"/>
    <rect x="38" y="74" width="124" height="2" rx="1" fill="#334155"/>
    <rect x="38" y="79" width="80" height="8" rx="2" fill={color} opacity=".2"/>
    <rect x="80" y="108" width="8" height="16" rx="2" fill="#94a3b8"/>
    <rect x="112" y="108" width="8" height="16" rx="2" fill="#94a3b8"/>
    <rect x="40" y="122" width="120" height="6" rx="2" fill="#cbd5e1"/>
  </svg>
);

const GamingSVG = ({ color = "#7c3aed" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="55" y="8" width="90" height="120" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2"/>
    <rect x="62" y="16" width="76" height="112" rx="5" fill="#0f172a"/>
    <rect x="66" y="22" width="68" height="50" rx="3" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
    <rect x="69" y="25" width="62" height="44" rx="2" fill={color} opacity=".06"/>
    <line x1="69" y1="35" x2="131" y2="35" stroke={color} strokeWidth="1" opacity=".4"/>
    <line x1="69" y1="43" x2="121" y2="43" stroke={color} strokeWidth="1" opacity=".25"/>
    <line x1="69" y1="51" x2="115" y2="51" stroke={color} strokeWidth="1" opacity=".25"/>
    <circle cx="100" cy="90" r="12" fill={color} opacity=".15" stroke={color} strokeWidth="1" opacity=".4"/>
    <line x1="92" y1="90" x2="108" y2="90" stroke={color} strokeWidth="1.5" opacity=".6"/>
    <line x1="100" y1="82" x2="100" y2="98" stroke={color} strokeWidth="1.5" opacity=".6"/>
    <rect x="66" y="108" width="68" height="4" rx="2" fill="#1e3a5f"/>
    <rect x="66" y="114" width="68" height="4" rx="2" fill={color} opacity=".4"/>
    <rect x="66" y="120" width="68" height="4" rx="2" fill={color} opacity=".2"/>
    <circle cx="75" cy="90" r="4" fill={color} opacity=".5"/>
    <circle cx="125" cy="90" r="4" fill={color} opacity=".5"/>
  </svg>
);

const MacSVG = ({ color = "#64748b" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="55" y="10" width="90" height="78" rx="8" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5"/>
    <rect x="62" y="16" width="76" height="66" rx="4" fill="#f8fafc"/>
    <rect x="66" y="20" width="68" height="58" rx="2" fill="#1e293b"/>
    <rect x="70" y="24" width="60" height="50" rx="1" fill={color} opacity=".06"/>
    <circle cx="100" cy="49" r="14" fill={color} opacity=".1" stroke={color} strokeWidth="1" opacity=".3"/>
    <path d="M94 49 L100 44 L106 49 L100 54 Z" fill={color} opacity=".4"/>
    <rect x="40" y="88" width="120" height="10" rx="3" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
    <rect x="82" y="96" width="36" height="6" rx="2" fill="#94a3b8"/>
    <rect x="40" y="104" width="120" height="4" rx="2" fill="#e2e8f0"/>
    <rect x="82" y="112" width="36" height="4" rx="2" fill="#cbd5e1"/>
  </svg>
);

const TabletSVG = ({ color = "#0ea5e9" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="55" y="4" width="90" height="132" rx="10" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="61" y="14" width="78" height="108" rx="4" fill="#1e293b"/>
    <rect x="65" y="18" width="70" height="100" rx="2" fill={color} opacity=".07"/>
    <rect x="70" y="26" width="60" height="4" rx="2" fill={color} opacity=".3"/>
    <rect x="70" y="34" width="50" height="3" rx="1.5" fill={color} opacity=".15"/>
    <rect x="70" y="42" width="60" height="40" rx="4" fill={color} opacity=".1"/>
    <rect x="70" y="88" width="28" height="8" rx="3" fill={color} opacity=".25"/>
    <rect x="102" y="88" width="28" height="8" rx="3" fill={color} opacity=".15"/>
    <rect x="70" y="100" width="60" height="3" rx="1.5" fill={color} opacity=".12"/>
    <rect x="70" y="106" width="40" height="3" rx="1.5" fill={color} opacity=".08"/>
    <circle cx="100" cy="130" r="5" fill="#cbd5e1"/>
  </svg>
);

const ILLUSTRATIONS = {
  laptop:  LaptopSVG,
  desktop: DesktopSVG,
  gaming:  GamingSVG,
  mac:     MacSVG,
  tablet:  TabletSVG,
};

export default function ProductImage({ type, image, badge, badgeCls, badgeLabel }) {
  const Illus = ILLUSTRATIONS[type] ?? LaptopSVG;
  return (
    <div className="card-image">
      {image
        ? <img src={image} alt="" className="card-photo" />
        : <Illus />
      }
      {badge && <span className={`badge ${badgeCls}`}>{badgeLabel}</span>}
    </div>
  );
}
