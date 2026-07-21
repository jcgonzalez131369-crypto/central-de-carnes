export const ORDER_URL = "https://ccarnesjunipero.netlify.app";

// Bot general de WhatsApp (atiende y dirige la venta de Junípero)
export const WHATSAPP_NUMBER = "524423331330";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, quiero hacer un pedido en Central de Carnes."
)}`;
export const WHATSAPP_DISPLAY = "442 333 1330";

export const BRANCHES = [
  {
    name: "Candiles",
    address: "Av. Candiles 184, Camino Real, 76903 Candiles, Qro.",
    note: "Sucursal Candiles",
    mapsQuery: "Central de Carnes Candiles Queretaro",
    whatsapp: "524424948036",
    whatsappDisplay: "442 494 8036",
  },
  {
    name: "Junípero",
    address: "Anillo Vial Fray Junípero Serra 40, local 5, 76269 Querétaro, Qro.",
    note: "Junto a gasolinera Mobil",
    mapsQuery: "Central de Carnes Junipero Queretaro",
    whatsapp: "524424094645",
    whatsappDisplay: "442 409 4645",
  },
  {
    name: "La Pradera",
    address: "Fracc. La Pradera (zona Blvd. Bisonte), Querétaro, Qro.",
    note: "Sucursal La Pradera",
    mapsQuery: "Central de Carnes La Pradera Queretaro",
    whatsapp: "524421232200",
    whatsappDisplay: "442 123 2200",
  },
];

export const HOURS = [
  { days: "Lunes a sábado", time: "8:00 AM – 6:00 PM" },
  { days: "Domingo", time: "8:00 AM – 5:00 PM" },
];
