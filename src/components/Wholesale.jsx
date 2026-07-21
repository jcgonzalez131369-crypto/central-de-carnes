import { motion } from "framer-motion";
import { Building2, Home, Check } from "lucide-react";
import { WHATSAPP_URL } from "../constants";

const PLANS = [
  {
    icon: Building2,
    title: "Mayoreo",
    subtitle: "Para restaurantes, taquerías y negocios",
    points: [
      "Precios preferenciales por volumen",
      "Cortes a la medida de tu negocio",
      "Entrega programada y facturación",
      "Atención personalizada por WhatsApp",
    ],
  },
  {
    icon: Home,
    title: "Menudeo",
    subtitle: "Para tu mesa de todos los días",
    points: [
      "Compra la cantidad exacta que necesitas",
      "Cortes frescos seleccionados a diario",
      "Recoge en cualquier sucursal",
      "Servicio a domicilio disponible",
    ],
  },
];

export default function Wholesale() {
  return (
    <section id="mayoreo" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-rojo">
            Precios especiales
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-marino sm:text-4xl">
            Mayoreo y Menudeo
          </h2>
          <p className="mt-4 text-base text-marino/65">
            Atendemos desde el consumo familiar hasta pedidos grandes para negocios,
            con precios pensados para cada volumen de compra.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PLANS.map(({ icon: Icon, title, subtitle, points }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-2xl p-8 sm:p-10 ${
                i === 0 ? "bg-marino text-white" : "border-2 border-marino/10 text-marino"
              }`}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                  i === 0 ? "bg-rojo text-white" : "bg-marino text-white"
                }`}
              >
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide">
                {title}
              </h3>
              <p className={`mt-1 text-sm font-medium ${i === 0 ? "text-white/70" : "text-marino/60"}`}>
                {subtitle}
              </p>

              <ul className="mt-6 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${i === 0 ? "text-rojo" : "text-rojo"}`} />
                    <span className={i === 0 ? "text-white/85" : "text-marino/75"}>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                  i === 0
                    ? "bg-rojo text-white hover:bg-rojo-dark"
                    : "bg-marino text-white hover:bg-marino-dark"
                }`}
              >
                Cotizar por WhatsApp
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
