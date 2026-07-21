import { BRANCHES, WHATSAPP_URL, WHATSAPP_DISPLAY } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-marino-dark py-12 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-central-carnes.png"
                alt="Central de Carnes"
                className="h-10 w-10"
              />
              <span className="font-display text-lg font-semibold tracking-wide">
                CENTRAL DE CARNES
              </span>
            </div>
            <p className="mt-4 text-sm text-white/60">
              Mayoreo y menudeo en Querétaro. Calidad y frescura todos los días.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white/90">
              Sucursales
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {BRANCHES.map((b) => (
                <li key={b.name}>{b.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-white/90">
              Contacto
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>Lunes a sábado 8:00 AM – 6:00 PM</li>
              <li>Domingo 8:00 AM – 5:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Central de Carnes. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
