import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHead, Shell } from "@/components/shell.jsx";
import { inr } from "@/lib/utils.js";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/products/")({ component: Products });

function Products() {
  const { state } = useSite();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const published = state.products.filter((p) => p.published);
  const cats = ["All", ...new Set(published.map((p) => p.category))];
  const list = useMemo(
    () =>
      published.filter(
        (p) => (cat === "All" || p.category === cat) && (p.name + p.summary).toLowerCase().includes(q.toLowerCase()),
      ),
    [published, cat, q],
  );

  return (
    <Shell>
      <PageHead
        kicker="Products"
        title="Software you can buy, then make yours."
        body="Licences for platforms we already run. Custom work starts with a quote."
      />
      <div className="container-page py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products"
            className="h-11 flex-1 rounded-full border border-line bg-paper px-4"
          />
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-3 py-2 text-sm ${cat === c ? "bg-ink text-bg" : "border border-line"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {list.map((p) => (
            <Link key={p.id} to="/products/$slug" params={{ slug: p.slug }} className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-brass">{p.category}</p>
              <h2 className="mt-2 text-3xl">{p.name}</h2>
              <p className="mt-2 text-muted">{p.summary}</p>
              <p className="mt-4 font-medium">{inr(p.price)} licence</p>
            </Link>
          ))}
          {list.length === 0 && <p className="text-muted">Nothing matches that filter.</p>}
        </div>
      </div>
    </Shell>
  );
}
