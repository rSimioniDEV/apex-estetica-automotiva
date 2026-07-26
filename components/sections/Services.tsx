"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const SERVICES = [
  {
    name: "Lavagem Premium",
    desc: "Descontaminação, lavagem em dois baldes e secagem sem contato para não marcar a pintura.",
    price: "a partir de R$ 120",
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820",
  },
  {
    name: "Polimento Técnico",
    desc: "Correção de riscos e swirls com politriz orbital, devolvendo o brilho original da pintura.",
    price: "a partir de R$ 450",
    image: "https://images.unsplash.com/photo-1620584898989-d39f7f9ed1b7",
  },
  {
    name: "Vitrificação Cerâmica",
    desc: "Camada de proteção cerâmica de longa duração contra sujeira, UV e microrriscos.",
    price: "a partir de R$ 890",
    image: "https://images.unsplash.com/photo-1708805282683-50a060eba80f",
  },
  {
    name: "Higienização Interna",
    desc: "Limpeza profunda de bancos, forro e carpetes com extração e sanitização completa.",
    price: "a partir de R$ 250",
    image: "https://images.unsplash.com/photo-1622329821376-a19fd6002562",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-surface py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <p className="font-body text-sm font-semibold uppercase tracking-[0.3em] text-racing">
            Serviços
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold text-paper sm:text-5xl">
            Feito sob medida para o seu carro.
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.name}
              variants={fadeUp}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-ink"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-paper">{service.name}</h3>
                <p className="mt-2 text-sm text-paper/70">{service.desc}</p>
                <p className="mt-4 font-body text-sm font-semibold text-racing">{service.price}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
