"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

const STATS = [
  { value: "8 anos", label: "de estrada" },
  { value: "3.400+", label: "carros atendidos" },
  { value: "4.9/5", label: "avaliação média" },
];

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0"
            alt="Detalhista da APEX finalizando o acabamento de um carro"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <p className="font-body text-sm font-semibold uppercase tracking-[0.3em] text-racing">
            Sobre a APEX
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold text-paper sm:text-5xl">
            Precisão de pista, aplicada no seu dia a dia.
          </h2>
          <p className="mt-6 font-body text-paper/75">
            Nascemos da paixão por carros de performance e trouxemos esse mesmo
            padrão técnico para a estética automotiva. Cada processo — da lavagem
            à vitrificação — segue protocolo próprio, com produtos de alta
            performance e uma equipe certificada que trata seu carro como se
            fosse o dela.
          </p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold text-paper sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
