import { motion } from "framer-motion";
import { Tag, ShoppingBag, Store, Percent } from "lucide-react";

const ITEMS = [
  {
    icon: Tag,
    title: "Consulta precios",
    text: "Lista de precios actualizada por WhatsApp, sin compromiso.",
  },
  {
    icon: ShoppingBag,
    title: "Haz tu pedido",
    text: "Ordena en línea o por WhatsApp en minutos.",
  },
  {
    icon: Store,
    title: "Recoge en tienda",
    text: "Listo y fresco en la sucursal que más te convenga.",
  },
  {
    icon: Percent,
    title: "Promociones exclusivas",
    text: "Ofertas semanales para mayoreo y menudeo.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Benefits() {
  return (
    <section id="beneficios" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-rojo">
            Fácil, rápido y de confianza
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-marino sm:text-4xl">
            Comprar con nosotros es simple
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-2xl border border-marino/10 bg-white p-7 shadow-sm hover:shadow-xl hover:shadow-marino/10 transition-shadow"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-marino text-white transition-colors group-hover:bg-rojo">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-wide text-marino">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-marino/65">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
