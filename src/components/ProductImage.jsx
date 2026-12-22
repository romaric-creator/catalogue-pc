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
    <rect x="10" y="100" width="180" height="10" rx="3" fill="#cbd5e1"/>
    <rect x="80" y="108" width="40" height="6" rx="2" fill="#94a3b8"/>
    <rect x="10" y="118" width="180" height="4" rx="2" fill="#e2e8f0"/>
  </svg>
);

const DesktopSVG = ({ color = "#2563eb" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="20" y="8" width="160" height="100" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="27" y="15" width="146" height="86" rx="3" fill="#1e293b"/>
    <rect x="38" y="26" width="60" height="4" rx="2" fill={color} opacity=".3"/>
    <rect x="38" y="34" width="124" height="2" rx="1" fill="#334155"/>
    <rect x="38" y="40" width="40" height="30" rx="3" fill={color} opacity=".15"/>
    <rect x="84" y="40" width="40" height="30" rx="3" fill={color} opacity=".1"/>
    <rect x="80" y="108" width="8" height="16" rx="2" fill="#94a3b8"/>
    <rect x="112" y="108" width="8" height="16" rx="2" fill="#94a3b8"/>
    <rect x="40" y="122" width="120" height="6" rx="2" fill="#cbd5e1"/>
  </svg>
);

const GamingSVG = ({ color = "#7c3aed" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="30" y="30" width="140" height="80" rx="20" fill="#1e293b" stroke="#334155" strokeWidth="2"/>
    <rect x="55" y="55" width="30" height="4" rx="2" fill={color} opacity=".6"/>
    <rect x="68" y="43" width="4" height="30" rx="2" fill={color} opacity=".6"/>
    <circle cx="130" cy="58" r="5" fill={color} opacity=".5"/>
    <circle cx="142" cy="66" r="5" fill={color} opacity=".5"/>
    <circle cx="118" cy="66" r="5" fill={color} opacity=".5"/>
    <circle cx="130" cy="74" r="5" fill={color} opacity=".5"/>
    <rect x="88" y="62" width="24" height="16" rx="4" fill={color} opacity=".2" stroke={color} strokeWidth="1"/>
    <circle cx="100" cy="70" r="4" fill={color} opacity=".4"/>
    <rect x="40" y="108" width="20" height="6" rx="3" fill="#334155"/>
    <rect x="140" y="108" width="20" height="6" rx="3" fill="#334155"/>
  </svg>
);

const MacSVG = ({ color = "#64748b" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="30" y="10" width="140" height="88" rx="8" fill="#e8e8e8" stroke="#d0d0d0" strokeWidth="1.5"/>
    <rect x="36" y="16" width="128" height="76" rx="5" fill="#f5f5f5"/>
    <rect x="40" y="20" width="120" height="68" rx="3" fill="#1a1a1a"/>
    <circle cx="100" cy="54" r="16" fill={color} opacity=".1" stroke={color} strokeWidth="1.5"/>
    <path d="M94 54 L101 48 L108 54 L101 60 Z" fill={color} opacity=".5"/>
    <rect x="40" y="98" width="120" height="10" rx="3" fill="#d0d0d0" stroke="#c0c0c0" strokeWidth="1"/>
    <rect x="82" y="106" width="36" height="6" rx="2" fill="#b0b0b0"/>
    <rect x="40" y="114" width="120" height="4" rx="2" fill="#e8e8e8"/>
    <rect x="82" y="122" width="36" height="4" rx="2" fill="#d0d0d0"/>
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
    <circle cx="100" cy="130" r="5" fill="#cbd5e1"/>
  </svg>
);

const PhoneSVG = ({ color = "#10b981" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="70" y="4" width="60" height="132" rx="10" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="75" y="18" width="50" height="96" rx="4" fill="#1e293b"/>
    <rect x="79" y="22" width="42" height="88" rx="2" fill={color} opacity=".07"/>
    <rect x="88" y="10" width="24" height="4" rx="2" fill="#94a3b8"/>
    <rect x="84" y="27" width="32" height="4" rx="2" fill={color} opacity=".3"/>
    <rect x="84" y="35" width="24" height="3" rx="1.5" fill={color} opacity=".15"/>
    <rect x="84" y="43" width="32" height="28" rx="4" fill={color} opacity=".12"/>
    <rect x="84" y="76" width="14" height="10" rx="3" fill={color} opacity=".25"/>
    <rect x="102" y="76" width="14" height="10" rx="3" fill={color} opacity=".15"/>
    <circle cx="100" cy="124" r="6" fill="#cbd5e1"/>
    <circle cx="100" cy="124" r="3" fill="#94a3b8"/>
  </svg>
);

const HeadphoneSVG = ({ color = "#f59e0b" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <path d="M60 80 Q60 30 100 30 Q140 30 140 80" stroke={color} strokeWidth="8" fill="none" strokeLinecap="round"/>
    <rect x="45" y="72" width="22" height="40" rx="10" fill={color} opacity=".8"/>
    <rect x="133" y="72" width="22" height="40" rx="10" fill={color} opacity=".8"/>
    <rect x="49" y="76" width="14" height="32" rx="7" fill={color}/>
    <rect x="137" y="76" width="14" height="32" rx="7" fill={color}/>
    <circle cx="56" cy="92" r="5" fill="white" opacity=".4"/>
    <circle cx="144" cy="92" r="5" fill="white" opacity=".4"/>
  </svg>
);

const ChargerSVG = ({ color = "#6366f1" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="65" y="20" width="70" height="60" rx="10" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="72" y="27" width="56" height="46" rx="7" fill="white" stroke={color} strokeWidth="1.5" opacity=".6"/>
    <path d="M95 42 L107 42 L100 55 L112 55 L88 75 L96 60 L85 60 Z" fill={color} opacity=".8"/>
    <rect x="88" y="80" width="24" height="8" rx="2" fill="#94a3b8"/>
    <rect x="94" y="88" width="12" height="20" rx="2" fill="#94a3b8"/>
    <rect x="80" y="108" width="8" height="12" rx="2" fill="#64748b"/>
    <rect x="112" y="108" width="8" height="12" rx="2" fill="#64748b"/>
  </svg>
);

const CableSVG = ({ color = "#64748b" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="20" y="62" width="30" height="16" rx="4" fill="#94a3b8"/>
    <rect x="15" y="66" width="10" height="8" rx="2" fill="#64748b"/>
    <rect x="150" y="62" width="30" height="16" rx="4" fill="#94a3b8"/>
    <rect x="175" y="66" width="10" height="8" rx="2" fill="#64748b"/>
    <path d="M50 70 Q75 30 100 70 Q125 110 150 70" stroke={color} strokeWidth="6" fill="none" strokeLinecap="round"/>
    <rect x="22" y="66" width="26" height="8" rx="2" fill={color} opacity=".3"/>
    <rect x="152" y="66" width="26" height="8" rx="2" fill={color} opacity=".3"/>
  </svg>
);

const StorageSVG = ({ color = "#0ea5e9" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="40" y="40" width="120" height="60" rx="8" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="48" y="48" width="104" height="44" rx="5" fill="white" stroke={color} strokeWidth="1" opacity=".5"/>
    <circle cx="140" cy="70" r="14" fill={color} opacity=".1" stroke={color} strokeWidth="1.5"/>
    <circle cx="140" cy="70" r="8" fill={color} opacity=".2"/>
    <circle cx="140" cy="70" r="3" fill={color} opacity=".6"/>
    <rect x="56" y="58" width="60" height="4" rx="2" fill={color} opacity=".3"/>
    <rect x="56" y="66" width="45" height="3" rx="1.5" fill={color} opacity=".2"/>
    <rect x="56" y="73" width="50" height="3" rx="1.5" fill={color} opacity=".15"/>
    <rect x="56" y="80" width="35" height="3" rx="1.5" fill={color} opacity=".1"/>
  </svg>
);

const MonitorSVG = ({ color = "#2563eb" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="15" y="8" width="170" height="100" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="22" y="15" width="156" height="86" rx="3" fill="#1e293b"/>
    <rect x="26" y="19" width="148" height="78" rx="2" fill={color} opacity=".06"/>
    <rect x="34" y="27" width="68" height="5" rx="2" fill={color} opacity=".3"/>
    <rect x="34" y="36" width="132" height="2" rx="1" fill="#334155"/>
    <rect x="34" y="42" width="40" height="30" rx="3" fill={color} opacity=".15"/>
    <rect x="80" y="42" width="40" height="30" rx="3" fill={color} opacity=".1"/>
    <rect x="126" y="42" width="40" height="30" rx="3" fill={color} opacity=".08"/>
    <rect x="34" y="76" width="132" height="2" rx="1" fill="#334155"/>
    <rect x="80" y="108" width="8" height="16" rx="2" fill="#94a3b8"/>
    <rect x="112" y="108" width="8" height="16" rx="2" fill="#94a3b8"/>
    <rect x="40" y="122" width="120" height="6" rx="2" fill="#cbd5e1"/>
    <circle cx="100" cy="11" r="2" fill="#64748b"/>
  </svg>
);

const BatterySVG = ({ color = "#22c55e" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="30" y="45" width="140" height="50" rx="8" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="168" y="57" width="12" height="26" rx="4" fill="#94a3b8"/>
    <rect x="38" y="53" width="96" height="34" rx="4" fill={color} opacity=".25"/>
    <rect x="38" y="53" width="96" height="34" rx="4" fill={color} opacity=".3" stroke={color} strokeWidth="1"/>
    <path d="M97 60 L107 60 L101 70 L111 70 L90 80 L96 70 L87 70 Z" fill={color} opacity=".9"/>
  </svg>
);

const AccessorySVG = ({ color = "#8b5cf6" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <circle cx="100" cy="70" r="30" fill="none" stroke={color} strokeWidth="4" opacity=".3"/>
    <circle cx="100" cy="70" r="18" fill={color} opacity=".15" stroke={color} strokeWidth="2"/>
    <circle cx="100" cy="70" r="8" fill={color} opacity=".5"/>
    <rect x="96" y="20" width="8" height="16" rx="4" fill={color} opacity=".6"/>
    <rect x="96" y="104" width="8" height="16" rx="4" fill={color} opacity=".6"/>
    <rect x="20" y="66" width="16" height="8" rx="4" fill={color} opacity=".6"/>
    <rect x="164" y="66" width="16" height="8" rx="4" fill={color} opacity=".6"/>
    <rect x="34" y="34" width="8" height="16" rx="4" fill={color} opacity=".4" transform="rotate(45 38 42)"/>
    <rect x="154" y="34" width="8" height="16" rx="4" fill={color} opacity=".4" transform="rotate(-45 162 42)"/>
  </svg>
);

const MultimediaSVG = ({ color = "#ec4899" }) => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" width="180">
    <rect x="30" y="20" width="100" height="70" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="36" y="26" width="88" height="58" rx="3" fill="#1e293b"/>
    <circle cx="80" cy="55" r="20" fill={color} opacity=".1" stroke={color} strokeWidth="1.5"/>
    <path d="M73 48 L73 62 L90 55 Z" fill={color} opacity=".7"/>
    <rect x="140" y="30" width="30" height="50" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2"/>
    <rect x="145" y="36" width="20" height="38" rx="3" fill="#1e293b"/>
    <rect x="148" y="42" width="14" height="4" rx="2" fill={color} opacity=".4"/>
    <rect x="148" y="50" width="14" height="4" rx="2" fill={color} opacity=".3"/>
    <rect x="148" y="58" width="10" height="4" rx="2" fill={color} opacity=".2"/>
    <rect x="40" y="96" width="80" height="4" rx="2" fill="#94a3b8"/>
    <rect x="60" y="98" width="40" height="8" rx="2" fill="#cbd5e1"/>
  </svg>
);

const ILLUSTRATIONS = {
  laptop:     LaptopSVG,
  desktop:    DesktopSVG,
  gaming:     GamingSVG,
  mac:        MacSVG,
  tablet:     TabletSVG,
  phone:      PhoneSVG,
  headphone:  HeadphoneSVG,
  charger:    ChargerSVG,
  cable:      CableSVG,
  storage:    StorageSVG,
  monitor:    MonitorSVG,
  battery:    BatterySVG,
  accessory:  AccessorySVG,
  multimedia: MultimediaSVG,
};

export default function ProductImage({ type, image, badge, badgeCls, badgeLabel }) {
  const Illus = ILLUSTRATIONS[type] ?? AccessorySVG;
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
