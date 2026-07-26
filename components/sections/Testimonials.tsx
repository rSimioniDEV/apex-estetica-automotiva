"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const REVIEWS = [
  {
    name: "Rafael Souza",
    car: "Golf GTI",
    quote:
      "Vitrifiquei o carro na APEX e depois de 6 meses a água ainda perola igual no primeiro dia. Trabalho impecável.",
  },
  {
    name: "Camila Duarte",
    car: "Jeep Compass",
    quote:
      "Levei pra higienização interna achando que não dava mais pra tirar o cheiro de cachorro. Ficou irreconhecível.",
  },
  {
    name: "Bruno Alencar",
    car: "Civic Si",
    quote:
      "O polimento técnico tirou riscos que eu já achava que eram definitivos. Atendimento super técnico, explicaram tudo.",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-xl"
      >
        <p className="font-body text-sm font-semibold uppercase tracking-[0.3em] text-racing">
          Depoimentos
        </p>
        <h2 className="mt-4 font-display text-4xl font-extrabold text-paper sm:text-5xl">
          Quem passou pela APEX, confirma.
        </h2>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-6 md:grid-cols-3"
      >
        {REVIEWS.map((review) => (
          <motion.figure
            key={review.name}
            variants={fadeUp}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-8"
          >
            <blockquote className="font-body text-paper/85">“{review.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-racing/20 font-display text-sm font-bold text-racing">
                {review.name.charAt(0)}
              </span>
              <span>
                <span className="block text-sm font-semibold text-paper">{review.name}</span>
                <span className="block text-xs text-muted">{review.car}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
