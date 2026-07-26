"use client";

import { motion } from "framer-motion";
import { fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

const HOURS = [
  { day: "Segunda a sexta", time: "08h às 18h" },
  { day: "Sábado", time: "08h às 13h" },
  { day: "Domingo", time: "Fechado" },
];

export default function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-6xl px-6 py-28">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-xl"
      >
        <p className="font-body text-sm font-semibold uppercase tracking-[0.3em] text-racing">
          Contato
        </p>
        <h2 className="mt-4 font-display text-4xl font-extrabold text-paper sm:text-5xl">
          Vamos deixar seu carro pronto.
        </h2>
      </motion.div>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-8"
        >
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wide text-paper">
              Endereço
            </p>
            <p className="mt-2 text-paper/75">
              Av. das Torres, 1450 — Água Verde
              <br />
              Curitiba, PR
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wide text-paper">
              Horário de funcionamento
            </p>
            <ul className="mt-2 space-y-1 text-paper/75">
              {HOURS.map((h) => (
                <li key={h.day} className="flex justify-between gap-8">
                  <span>{h.day}</span>
                  <span className="text-muted">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="https://wa.me/5541999998888?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20na%20APEX."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-racing px-8 py-4 font-body font-semibold text-paper shadow-lg shadow-racing/20 transition-transform hover:scale-105"
          >
            Chamar no WhatsApp
          </a>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="overflow-hidden rounded-2xl border border-white/10"
        >
          <iframe
            title="Localização da APEX Estética Automotiva em Curitiba"
            src="https://www.google.com/maps?q=Água+Verde,+Curitiba,+PR&output=embed"
            className="h-full min-h-[320px] w-full grayscale invert-[92%] contrast-[90%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
