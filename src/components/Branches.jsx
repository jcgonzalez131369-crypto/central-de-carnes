import { motion } from "framer-motion";
import { MapPin, ExternalLink, MessageCircle } from "lucide-react";
import { BRANCHES } from "../constants";

export default function Branches() {
  return (
    <section id="sucursales" className="bg-marino/[0.03] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-rojo">
            Encuéntranos
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-marino sm:text-4xl">
            Nuestras sucursales en Querétaro
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((branch, i) => (
            <motion.div
              key={branch.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-marino/10 bg-white p-7 shadow-sm hover:shadow-xl hover:shadow-marino/10 transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rojo/10 text-rojo">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-marino">
                {branch.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-marino/65">{branch.address}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-rojo">
                {branch.note}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  branch.mapsQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-marino hover:text-rojo transition-colors cursor-pointer"
              >
                Cómo llegar
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(
                  `Hola, quiero información de Central de Carnes ${branch.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-marino/70 hover:text-rojo transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                {branch.whatsappDisplay}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
