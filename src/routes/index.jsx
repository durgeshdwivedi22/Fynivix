import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/shell.jsx";
import { ProcessSection, EcosystemSection } from "@/components/studio-sections.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/")({ component: Home });

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function Home() {
  const { state } = useSite();
  const s = state.settings;
  const services = state.services.filter((x) => x.published);
  const products = state.products.filter((x) => x.published).slice(0, 3);

  return (
    <Shell>
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(#2a2e3d 1px, transparent 1px), linear-gradient(90deg, #2a2e3d 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <motion.div
          className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-brass/20 blur-3xl"
          animate={{ x: [0, -30, 10, 0], y: [0, 20, -10, 0], opacity: [0.35, 0.6, 0.4, 0.35] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -left-16 bottom-0 size-72 rounded-full bg-sky-900/30 blur-3xl"
          animate={{ x: [0, 24, 0], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container-page relative grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <motion.div className="lg:col-span-8" initial="hidden" animate="show" variants={fade}>
            <p className="text-xs uppercase tracking-[0.28em] text-brass">{s.heroKicker}</p>
            <h1 className="mt-6 max-w-4xl text-5xl uppercase md:text-7xl">{s.heroTitle}</h1>
            <p className="mt-4 font-display text-xl text-ink/90 md:text-2xl">Intelligent software. Powerful AI. Limitless possibilities.</p>
            <p className="mt-6 max-w-xl text-muted">{s.heroBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-medium text-bg hover:bg-brass-deep">
                Explore our solutions <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-brass">
                Start your project <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
          <motion.aside className="lg:col-span-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <div className="rounded-2xl border border-line bg-paper p-6 shadow-[0_0_40px_rgba(231,177,90,0.08)]">
              <p className="text-xs uppercase tracking-[0.18em] text-faint">Engagement</p>
              <p className="mt-3 font-display text-2xl">A written scope, then a working slice.</p>
              <p className="mt-3 text-sm text-muted">Custom work is quoted. Licensed products can be added to the cart.</p>
            </div>
          </motion.aside>
        </div>
      </section>

      <section className="border-b border-line bg-bg-deep">
        <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {s.stats.map((st) => (
            <div key={st.label}>
              <p className="font-display text-4xl text-brass">{st.value}</p>
              <p className="mt-1 text-sm text-muted">{st.label}</p>
            </div>
          ))}
        </div>
        <p className="container-page pb-8 text-xs text-faint">Figures stay blank until you enter verified numbers in the content desk.</p>
      </section>

      <section className="container-page py-20">
        <p className="text-xs uppercase tracking-[0.22em] text-brass">Solutions</p>
        <h2 className="mt-3 max-w-2xl text-4xl uppercase">Technology is the craft. The outcome is the point.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((svc) => (
            <Link key={svc.id} to="/services/$slug" params={{ slug: svc.slug }} className="group rounded-2xl border border-line bg-paper p-5 transition hover:-translate-y-1 hover:border-brass/50">
              <ArrowUpRight className="text-brass transition group-hover:translate-x-1" size={18} />
              <h3 className="mt-8 text-2xl">{svc.name}</h3>
              <p className="mt-2 text-sm text-muted">{svc.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-bg-deep">
        <div className="container-page py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-4xl uppercase">Product marketplace</h2>
            <Link to="/products" className="text-sm text-brass">View all</Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {products.map((p) => (
              <Link key={p.id} to="/products/$slug" params={{ slug: p.slug }} className="rounded-2xl border border-line bg-paper p-5 hover:border-brass/40">
                <p className="text-xs uppercase tracking-[0.16em] text-brass">{p.category}</p>
                <h3 className="mt-3 text-2xl">{p.name}</h3>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <EcosystemSection />
    </Shell>
  );
}
