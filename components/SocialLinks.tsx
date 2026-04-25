"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaEnvelope, FaFacebookF, FaInstagram, FaShoppingBag, FaWhatsapp } from "react-icons/fa";

type LinkKey = "whatsapp" | "email" | "instagram" | "facebook" | "meesho";

type SocialLink = {
  id: LinkKey;
  label: string;
  detail: string;
  href: string;
  icon: IconType;
  external?: boolean;
};

const links: SocialLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    detail: "+91 70177 14167",
    href: "https://wa.me/917017714167?text=Hare%20Krishna,%20I%20want%20to%20enquire%20about%20your%20products.",
    icon: FaWhatsapp
  },
  {
    id: "email",
    label: "Email",
    detail: "crownofkrishna@gmail.com",
    href: "mailto:crownofkrishna@gmail.com?subject=I%20have%20query%20about%20Crown%20of%20Krishna&body=Hare%20Krishna,%0AName%20-%20%0APhone%20Number%20-%20%0AMessage%20-%20",
    icon: FaEnvelope
  },
  {
    id: "instagram",
    label: "Instagram",
    detail: "@crown_of_krishna",
    href: "https://www.instagram.com/crown_of_krishna?igsh=YzVmMWY4OWp4YTV3",
    icon: FaInstagram,
    external: true
  },
  {
    id: "facebook",
    label: "Facebook",
    detail: "Crown of Krishna",
    href: "https://www.facebook.com/profile.php?id=61551704851040",
    icon: FaFacebookF,
    external: true
  },
  {
    id: "meesho",
    label: "Meesho",
    detail: "CrownOfKrishna55272",
    href: "https://www.meesho.com/CrownOfKrishna55272?_ms=3.0.1",
    icon: FaShoppingBag,
    external: true
  }
];

type SocialLinksProps = {
  compact?: boolean;
  showOnly?: LinkKey[];
};

export default function SocialLinks({ compact = false, showOnly }: SocialLinksProps) {
  const visibleLinks = showOnly ? links.filter((link) => showOnly.includes(link.id)) : links;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.08
          }
        }
      }}
      className={
        compact
          ? "grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
          : "grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
      }
    >
      {visibleLinks.map((link) => {
        const Icon = link.icon;

        return (
          <motion.a
            key={link.id}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0 }
            }}
            whileHover={{ y: -6, scale: 1.025 }}
            whileTap={{ scale: 0.98 }}
            className="group relative isolate flex min-h-36 flex-col items-center justify-center overflow-hidden rounded-lg border border-antique/20 bg-white/[0.045] p-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-300 hover:border-antique-light/60 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-antique-light/60"
          >
            <span className="absolute inset-0 -z-10 bg-edge-glow opacity-0 transition duration-300 group-hover:opacity-100" />
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-antique/30 bg-black/35 text-antique-light transition duration-300 group-hover:border-antique-light group-hover:bg-antique-light group-hover:text-black">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="mt-4 text-base font-semibold text-stone-50">{link.label}</span>
            <span className="mt-2 max-w-full break-words text-xs leading-5 text-stone-400">{link.detail}</span>
          </motion.a>
        );
      })}
    </motion.div>
  );
}
