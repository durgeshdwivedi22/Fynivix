import { motion } from "framer-motion";
import { Code, LifeBuoy, Map, PenTool, Rocket, Search, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/lib/site-store.jsx";

const ICONS = { Search, Map, PenTool, Code, ShieldCheck, Rocket, LifeBuoy };

export function ProcessSection() {
  const { state } = useSite();
  const steps = [...(state.steps || [])].filter((s) => s.enabled).sort((a, b) => a.order - b.order);
  const [active, setActive] = useState(0);
  const current = steps[active] || steps[0];
  if (!current) return null;
  const Icon = ICONS[current.icon] || Search;
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <motion.section
      className="border-y border-line bg-bg"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-page py-20">
        <p className="text-xs uppercase tracking-[0.22em] text-brass">Our development process</p>
        <h2 className="mt-3 max-w-3xl text-4xl uppercase md:text-5xl">From vision to reality.</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Every great product begins with a clear vision. Our structured engineering process transforms ideas into powerful digital experiences.
        </p>

        <div className="mt-10 hidden md:block">
          <div className="relative h-px bg-line">
            <motion.div className="absolute left-0 top-0 h-px bg-brass" animate={{ width: `${progress}%` }} transition={{ duration: 0.35 }} />
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2">
            {steps.map((step, i) => (
              <button
                key={step.id}
                onClick={() => setActive(i)}
                className={`rounded-xl border px-2 py-3 text-left ${i === active ? "border-brass bg-paper shadow-[0_0_24px_rgba(231,177,90,0.16)]" : "border-line"}`}
              >
                <span className={`text-xs ${i === active ? "text-brass" : "text-faint"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 block text-sm font-medium">{step.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-2 md:hidden">
          {steps.map((step, i) => (
            <button
              key={step.id}
              onClick={() => setActive(i)}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${i === active ? "border-brass bg-paper" : "border-line"}`}
            >
              <span className="text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
              <span>{step.title}</span>
            </button>
          ))}
        </div>

        <motion.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid gap-6 rounded-2xl border border-line bg-paper p-6 md:grid-cols-[auto_1fr]">
          <div className="grid size-12 place-items-center rounded-xl border border-brass/40 text-brass">
            <Icon size={20} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-brass">{String(active + 1).padStart(2, "0")} — {current.title}</p>
            <p className="mt-3 max-w-2xl text-lg text-muted">{current.body}</p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export function EcosystemSection() {
  const { state } = useSite();
  const items = (state.technologies || []).filter((t) => t.enabled);
  const categories = [...new Set(items.map((t) => t.category))];
  const [cat, setCat] = useState(categories[0] || "");
  const visible = items.filter((t) => t.category === cat);
  const [picked, setPicked] = useState(visible[0]?.id || "");
  const selected = items.find((t) => t.id === picked) || visible[0];

  function chooseCat(next) {
    setCat(next);
    const first = items.find((t) => t.category === next);
    if (first) setPicked(first.id);
  }

  if (!categories.length) return null;

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "linear-gradient(#2a2e3d 1px, transparent 1px), linear-gradient(90deg, #2a2e3d 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="container-page relative py-20">
        <p className="text-xs uppercase tracking-[0.22em] text-brass">Our technology ecosystem</p>
        <h2 className="mt-3 max-w-3xl text-4xl uppercase md:text-5xl">Powered by the right technology.</h2>
        <p className="mt-4 max-w-2xl text-muted">
          We combine modern engineering tools, intelligent platforms and proven technologies to create digital solutions built for performance, reliability and scale.
        </p>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={c === cat}
              onClick={() => chooseCat(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm ${c === cat ? "bg-brass text-bg" : "border border-line text-muted"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
          <motion.div key={cat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {visible.map((t) => (
              <button
                key={t.id}
                onClick={() => setPicked(t.id)}
                className={`rounded-2xl border bg-paper p-4 text-left transition hover:shadow-[0_0_24px_rgba(231,177,90,0.16)] ${picked === t.id ? "border-brass" : "border-line"}`}
              >
                <span className="grid size-10 place-items-center rounded-lg border border-line font-display text-sm text-brass">{t.mark}</span>
                <span className="mt-4 block font-medium">{t.name}</span>
              </button>
            ))}
          </motion.div>
          {selected && (
            <aside className="h-fit rounded-2xl border border-line bg-elevated p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-faint">{selected.category}</p>
              <h3 className="mt-3 text-3xl">{selected.name}</h3>
              <p className="mt-3 text-muted">{selected.body}</p>
              <p className="mt-6 text-xs text-faint">Marks are abbreviations, not vendor logos. Replace the short mark in the content desk if you have rights to a mark.</p>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
