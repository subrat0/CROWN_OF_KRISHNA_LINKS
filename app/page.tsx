import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight text-stone-50">
      <Hero />
      <section
        id="connect"
        className="relative border-y border-antique/15 bg-[linear-gradient(180deg,#050505_0%,#0b0805_48%,#050505_100%)] px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-9 text-center">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.36em] text-antique-light/80">
              Connect
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold text-antique-light sm:text-4xl">
              Social & Contact Links
            </h2>
            <p className="mt-4 text-pretty text-sm leading-7 text-stone-300 sm:text-base">
              Reach Crown of Krishna directly for Laddu Gopal Poshak, Pagri and deity accessory enquiries.
            </p>
          </div>
          <SocialLinks />
        </div>
      </section>
      <Cards />
    </main>
  );
}
