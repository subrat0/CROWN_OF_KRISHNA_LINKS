"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGem, FaStore } from "react-icons/fa";

const cards = [
  {
    title: "Wholesale",
    description: "Premium bulk supply for deity poshak, pagri and accessories.",
    icon: FaGem
  },
  {
    title: "Retail",
    description: "Elegant devotional selections for daily seva and festivals.",
    icon: FaStore
  }
];

export default function Cards() {
  return (
    <section className="relative bg-midnight px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-antique/40 to-transparent" />
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.36em] text-antique-light/80">
            Explore
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold text-antique-light sm:text-4xl">
            Wholesale & Retail
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map((card, index) => (
            <TiltCard key={card.title} index={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}

type TiltCardProps = (typeof cards)[number] & {
  index: number;
};

function TiltCard({ title, description, icon: Icon, index }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.68, delay: index * 0.08, ease: "easeOut" }}
      className="[perspective:1000px]"
    >
      <Link
        href="/coming-soon"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const rotateY = ((x / rect.width) - 0.5) * 12;
          const rotateX = ((0.5 - y / rect.height)) * 12;
          setTilt({ rotateX, rotateY });
        }}
        onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
        }}
        className="group relative isolate flex min-h-72 transform-gpu flex-col justify-between overflow-hidden rounded-lg border border-antique/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.025))] p-7 shadow-gold-sm backdrop-blur-xl transition duration-300 hover:border-antique-light/55 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-antique-light/60 sm:p-8"
      >
        <span className="absolute inset-0 -z-10 bg-gold-radial opacity-60 transition duration-300 group-hover:opacity-100" />
        <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-antique-light/70 to-transparent" />
        <div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-antique/35 bg-black/35 text-antique-light shadow-gold-sm transition duration-300 group-hover:bg-antique-light group-hover:text-black">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="mt-8 text-3xl font-semibold text-stone-50 sm:text-4xl">{title}</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-300 sm:text-base">{description}</p>
        </div>
        <span className="mt-10 inline-flex w-fit items-center rounded-full border border-antique/35 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-antique-light transition duration-300 group-hover:border-antique-light group-hover:bg-antique-light group-hover:text-black">
          Coming Soon
        </span>
      </Link>
    </motion.div>
  );
}
