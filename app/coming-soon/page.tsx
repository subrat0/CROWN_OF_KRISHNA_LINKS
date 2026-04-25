import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";

export default function ComingSoonPage() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-midnight px-4 py-10 text-stone-50 sm:px-6">
      <Image
        src="/krishna-temple-hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-center"
      />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_center,rgba(199,152,64,0.18),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.74),rgba(0,0,0,0.92))]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-antique-light/70 to-transparent" />

      <section className="mx-auto w-full max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.38em] text-antique-light/80">
          Crown of Krishna
        </p>
        <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight text-antique-light sm:text-6xl">
          Website Development Going On
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-8 text-stone-200 sm:text-lg">
          Our full catalogue experience is being prepared. For orders, wholesale enquiries or product details,
          please contact us directly.
        </p>

        <div className="mt-10">
          <SocialLinks compact showOnly={["whatsapp", "instagram", "facebook"]} />
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center justify-center rounded-full border border-antique/45 px-6 py-3 text-sm font-semibold text-antique-light transition duration-300 hover:border-antique-light hover:bg-antique-light/10 focus:outline-none focus:ring-2 focus:ring-antique-light/50"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}
