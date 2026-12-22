import { BADGES, SPEC_ICONS, WHATSAPP_NUMBER } from "../data/computers";
import ProductImage from "./ProductImage";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="wa-icon">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
  </svg>
);

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

function buildMessage(pc) {
  const specs = Object.entries(pc.specs)
    .map(([k, v]) => `  - ${k}: ${v}`)
    .join("\n");
  const prixStr = pc.prix > 0 ? `${pc.prix.toLocaleString("fr-FR")} FCFA` : "Prix sur demande";
  return encodeURIComponent(
    `Bonjour,\n\nJe suis interesse(e) par :\n\n*${pc.nom}* — ${prixStr}\n\nCaracteristiques :\n${specs}\n\nMerci de me recontacter.`
  );
}

export default function ProductCard({ pc, onAddToCart }) {
  const badge = pc.badge ? BADGES[pc.badge] : null;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildMessage(pc)}`;

  return (
    <div className="card">
      <ProductImage
        type={pc.imageType}
        image={pc.image}
        badge={!!badge}
        badgeCls={badge?.cls}
        badgeLabel={badge?.label}
      />

      <div className="card-body">
        <div className="card-header">
          <div className="card-title-block">
            <div className="card-title">{pc.nom}</div>
            <div className="card-category">{pc.categorie}</div>
          </div>
          <div className="price-block">
            {pc.prix > 0 ? (
              <>
                <div className="card-price">{pc.prix.toLocaleString("fr-FR")}</div>
                <div className="price-xaf">FCFA</div>
              </>
            ) : (
              <div className="card-price price-sur-demande">Sur demande</div>
            )}
          </div>
        </div>

        <hr className="card-divider" />

        <div className="specs">
          {Object.entries(pc.specs).slice(0, 4).map(([label, val]) => (
            <div className="spec-row" key={label}>
              <span className="spec-label">
                <span className="spec-tag">{SPEC_ICONS[label] ?? "—"}</span>
                {label}
              </span>
              <span className="spec-value">{val}</span>
            </div>
          ))}
        </div>

        <div className="card-actions">
          <button
            className="btn-cart"
            onClick={() => onAddToCart(pc)}
          >
            <CartIcon />
            Ajouter
          </button>
          <a
            className="btn-whatsapp"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Commander
          </a>
        </div>
      </div>
    </div>
  );
}
