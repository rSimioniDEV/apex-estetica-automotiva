"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, fadeUp, stagger } from "@/lib/animations";

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <Image
        src="https://images.unsplash.com/photo-1633014041037-f5446fb4ce99"
        alt="Carro esportivo escuro após detalhamento na APEX"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

      <div
        className="absolute -right-24 top-0 hidden h-full w-1/2 skew-x-[-12deg] bg-racing/10 md:block"
        aria-hidden="true"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative mx-auto w-full max-w-6xl px-6"
      >
        <motion.p
          variants={fadeUp}
          className="font-body text-sm font-semibold uppercase tracking-[0.3em] text-racing"
        >
          Curitiba · PR
        </motion.p>

        <motion.h1
          variants={fadeIn}
          className="mt-4 max-w-2xl font-display text-5xl font-extrabold leading-[1.05] text-paper sm:text-6xl lg:text-7xl"
        >
          Performance também se vê no acabamento.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl font-body text-lg text-paper/80"
        >
          Estética automotiva de alta precisão: lavagem premium, polimento técnico
          e vitrificação cerâmica para quem trata o carro como deveria ser tratado.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
          <a
            href="https://wa.me/5541999998888?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20na%20APEX."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-racing px-8 py-4 font-body font-semibold text-paper shadow-lg shadow-racing/20 transition-transform hover:scale-105"
          >
            Agendar pelo WhatsApp
          </a>
          <a
            href="#servicos"
            className="rounded-full border border-white/20 px-8 py-4 font-body font-semibold text-paper transition-colors hover:border-racing hover:text-racing"
          >
            Ver serviços
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
