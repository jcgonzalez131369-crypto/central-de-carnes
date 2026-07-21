import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { BRANCHES, WHATSAPP_URL, WHATSAPP_DISPLAY } from "../constants";

export default function Contact() {
  const [active, setActive] = useState(0);
  const branch = BRANCHES[active];

  return (
    <section id="contacto" className="bg-marino/[0.03] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-rojo">
            Hablemos
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-marino sm:text-4xl">
            Contacto y ubicación
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex flex-col justify-center rounded-2xl bg-marino p-8 text-white sm:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rojo">
              <MessageCircle className="h-7 w-7" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide">
              Escríbenos por WhatsApp
            </h3>
            <p className="mt-2 text-white/70">
              Precios, pedidos, mayoreo o domicilio — respuesta rápida todos los días.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-rojo px-6 py-4 text-base font-semibold text-white shadow-lg shadow-rojo/30 hover:bg-rojo-dark transition-colors cursor-pointer"
            >
              <Phone className="h-5 w-5" />
              {WHATSAPP_DISPLAY}
            </a>

            <div className="mt-8 flex flex-wrap gap-2">
              {BRANCHES.map((b, i) => (
                <button
                  key={b.name}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
                    active === i
                      ? "bg-white text-marino"
                      : "bg-white/10 text-white/75 hover:bg-white/20"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 overflow-hidden rounded-2xl border border-marino/10 shadow-sm"
          >
            <iframe
              title={`Mapa sucursal ${branch.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                branch.mapsQuery
              )}&output=embed`}
              className="h-80 w-full sm:h-full sm:min-h-[22rem]"
              style={{ border: 0 }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
