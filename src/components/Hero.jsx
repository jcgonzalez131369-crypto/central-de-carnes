import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Tag } from "lucide-react";
import { ORDER_URL, WHATSAPP_URL } from "../constants";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marino pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <img
        src="/logo-central-carnes.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-16 h-[26rem] w-[26rem] opacity-[0.08] grayscale brightness-0 invert sm:h-[34rem] sm:w-[34rem]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(196,30,58,0.25),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="max-w-3xl"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 ring-1 ring-white/20"
          >
            Querétaro · Candiles · Junípero · La Pradera
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-5xl font-semibold uppercase leading-[1.02] tracking-tight text-white sm:text-7xl"
          >
            Central de <span className="text-rojo">Carnes</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl"
          >
            <span className="font-semibold text-white">Mayoreo y Menudeo.</span>{" "}
            Cortes frescos y de calidad todos los días, con precios especiales para
            negocios y familias — y servicio a domicilio.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-rojo px-7 py-4 text-base font-semibold text-white shadow-xl shadow-rojo/30 transition-all hover:bg-rojo-dark hover:shadow-rojo/40 cursor-pointer"
            >
              Hacer pedido
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/15 cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp directo
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-14 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3"
          >
            {[
              { icon: ShieldCheck, text: "Calidad garantizada, corte del día" },
              { icon: Tag, text: "Precios especiales de mayoreo" },
              { icon: Truck, text: "Entrega a domicilio en Querétaro" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-white/85">
                <Icon className="h-5 w-5 shrink-0 text-rojo" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
