"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const whatsappLink =
  "https://wa.me/917017714167?text=Hare%20Krishna,%20I%20want%20to%20enquire%20about%20your%20products.";

export default function Hero() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const imageX = useTransform(pointerX, [-1, 1], [-16, 16]);
  const imageY = useTransform(pointerY, [-1, 1], [-10, 10]);
  const contentX = useTransform(pointerX, [-1, 1], [6, -6]);
  const contentY = useTransform(pointerY, [-1, 1], [5, -5]);

  return (
    <section
      className="relative isolate flex min-h-[78svh] items-center justify-center overflow-hidden bg-midnight px-4 pb-14 pt-20 text-center sm:min-h-[82vh] sm:px-6 lg:px-8"
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
        pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
      }}
      onMouseLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
    >
      <motion.div style={{ x: imageX, y: imageY }} className="absolute -inset-5 -z-30">
        <Image
          src="/krishna-temple-hero.png"
          alt="Krishna inspired temple background with gold details"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_46%,rgba(199,152,64,0.16),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.68),rgba(0,0,0,0.82)_54%,#050505_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-midnight to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{ x: contentX, y: contentY }}
        className="mx-auto flex w-full max-w-5xl flex-col items-center"
      >
        <div className="mb-7 flex h-18 w-18 items-center justify-center rounded-full border border-antique/50 bg-black/35 shadow-gold backdrop-blur">
            <Image
              src="/crown-icon.png"
              alt="Crown Icon"
              width={92}
              height={92}
              className="h-full w-full object-contain"
            />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-antique-light/85">
          Hare Krishna
        </p>
        <h1 className="mt-5 text-balance text-5xl font-semibold leading-[0.95] text-antique-light drop-shadow-[0_8px_28px_rgba(0,0,0,0.7)] sm:text-7xl lg:text-8xl">
          Crown of Krishna
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-8 text-stone-100 sm:text-xl">
          Wholesale & Retail of Laddu Gopal Poshak, Pagri & All Deity Accessories
        </p>
        <div className="mt-9 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappLink}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-antique-light px-6 py-3 text-sm font-bold text-black shadow-gold-sm transition duration-300 hover:scale-[1.03] hover:bg-white focus:outline-none focus:ring-2 focus:ring-antique-light focus:ring-offset-2 focus:ring-offset-black"
          >
            <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            WhatsApp Enquiry
          </a>
          <Link
            href="#connect"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-antique/45 bg-black/25 px-6 py-3 text-sm font-semibold text-antique-light backdrop-blur transition duration-300 hover:scale-[1.03] hover:border-antique-light hover:bg-antique-light/10 focus:outline-none focus:ring-2 focus:ring-antique-light/50"
          >
            View Links
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
