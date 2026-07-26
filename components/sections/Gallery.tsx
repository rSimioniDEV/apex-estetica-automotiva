"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { scaleIn, stagger } from "@/lib/animations";

const PHOTOS = [
  "https://images.unsplash.com/photo-1485291571150-772bcfc10da5",
  "https://images.unsplash.com/photo-1605437241278-c1806d14a4d9",
  "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f",
  "https://images.unsplash.com/photo-1554294314-80a5fb7e6bd5",
  "https://images.unsplash.com/photo-1620584899131-a5ff5f8fbb03",
  "https://images.unsplash.com/photo-1708805282706-f44730b7e527",
];

export default function Gallery() {
  return (
    <section id="galeria" className="bg-surface py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <p className="font-body text-sm font-semibold uppercase tracking-[0.3em] text-racing">
            Galeria
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold text-paper sm:text-5xl">
            Resultado que fala por si.
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3"
        >
          {PHOTOS.map((src, i) => (
            <motion.div
              key={src}
              variants={scaleIn}
              className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 aspect-[16/10] md:col-span-1 md:aspect-square" : "aspect-square"}`}
            >
              <Image
                src={src}
                alt="Carro detalhado pela APEX Estética Automotiva"
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
                sizes="(min-width: 768px) 33vw, 50vw"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
