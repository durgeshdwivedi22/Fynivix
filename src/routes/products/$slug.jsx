import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHead, Shell } from "@/components/shell.jsx";
import { inr } from "@/lib/utils.js";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/products/$slug")({ component: ProductPage });

function ProductPage() {
  const { slug } = Route.useParams();
  const { state, addToCart } = useSite();
  const [added, setAdded] = useState(false);
  const p = state.products.find((x) => x.slug === slug && x.published);
  if (!p) {
    return (
      <Shell>
        <PageHead kicker="Products" title="Unavailable" />
      </Shell>
    );
  }
  return (
    <Shell>
      <PageHead kicker={p.category} title={p.name} body={p.summary} />
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="text-lg">{p.description}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="rounded-xl border border-line bg-paper px-4 py-3 text-sm">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <aside className="h-fit rounded-2xl bg-forest p-6 text-cream">
          <p className="text-sm text-cream/70">Annual licence</p>
          <p className="mt-1 font-display text-4xl">{inr(p.price)}</p>
          <button
            className="mt-6 w-full rounded-full bg-cream py-3 text-sm text-forest"
            onClick={() => {
              addToCart(p.id);
              setAdded(true);
            }}
          >
            {added ? "Added to cart" : "Add to cart"}
          </button>
          <Link to="/cart" className="mt-3 block text-center text-sm text-cream/80">
            Review cart
          </Link>
        </aside>
      </div>
    </Shell>
  );
}
