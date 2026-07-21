import { motion } from "framer-motion";
import { Beef, Drumstick, Ham, Sandwich } from "lucide-react";
import { WHATSAPP_URL } from "../constants";

const CATEGORIES = [
  {
    icon: Beef,
    title: "Res",
    text: "Arrachera, ribeye, T-bone, milanesa, molida y cortes especiales.",
  },
  {
    icon: Ham,
    title: "Cerdo",
    text: "Chuleta, costilla, pierna, lomo y carne para carnitas.",
  },
  {
    icon: Drumstick,
    title: "Pollo",
    text: "Pechuga, pierna, muslo, alitas y pollo entero.",
  },
  {
    icon: Sandwich,
    title: "Embutidos y más",
    text: "Chorizo, jamón, tocino y complementos para tu parrilla.",
  },
];

export default function Products() {
  return (
    <section id="productos" className="bg-marino/[0.03] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-rojo">
            Catálogo
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-marino sm:text-4xl">
            Productos destacados
          </h2>
          <p className="mt-4 text-base text-marino/65">
            Cortes seleccionados y frescos cada día. Consulta el catálogo completo y
            precios por WhatsApp.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-2xl bg-marino text-white shadow-lg"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-rojo/25 blur-2xl" />
              <div className="relative p-7">
                <Icon className="h-10 w-10 text-rojo" strokeWidth={1.6} />
                <h3 className="mt-6 font-display text-xl font-semibold uppercase tracking-wide">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border-2 border-marino px-7 py-3.5 text-sm font-semibold text-marino transition-colors hover:bg-marino hover:text-white cursor-pointer"
          >
            Ver catálogo completo por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
