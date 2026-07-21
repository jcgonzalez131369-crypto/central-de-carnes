import { motion } from "framer-motion";
import { Clock, Truck, MapPinned, Timer } from "lucide-react";
import { HOURS } from "../constants";

export default function HoursDelivery() {
  return (
    <section id="domicilio" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-marino p-8 text-white sm:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-rojo">
              <Clock className="h-7 w-7" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide sm:text-3xl">
              Horario de atención
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Válido en nuestras tres sucursales de Querétaro.
            </p>

            <div className="mt-8 divide-y divide-white/10 rounded-xl bg-white/5">
              {HOURS.map((h) => (
                <div key={h.days} className="flex items-center justify-between px-5 py-4">
                  <span className="font-medium text-white/90">{h.days}</span>
                  <span className="font-display text-lg font-semibold text-rojo">{h.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border-2 border-marino/10 p-8 sm:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-marino text-white">
              <Truck className="h-7 w-7" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide text-marino sm:text-3xl">
              Servicio a domicilio
            </h2>
            <p className="mt-2 text-sm text-marino/65">
              Llevamos tu pedido fresco hasta la puerta de tu casa o negocio.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <MapPinned className="mt-0.5 h-5 w-5 shrink-0 text-rojo" />
                <div>
                  <p className="font-semibold text-marino">Zona de cobertura</p>
                  <p className="text-sm text-marino/65">
                    Candiles, Junípero, La Pradera y colonias cercanas dentro de Querétaro.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Timer className="mt-0.5 h-5 w-5 shrink-0 text-rojo" />
                <div>
                  <p className="font-semibold text-marino">Tiempo de entrega</p>
                  <p className="text-sm text-marino/65">
                    Confirmamos tiempo estimado al recibir tu pedido por WhatsApp, según tu zona.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
