import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/insights/")({ component: Insights });

function Insights() {
  const { state } = useSite();
  return (
    <Shell>
      <PageHead kicker="Insights" title="Notes from delivery." />
      <div className="container-page grid gap-4 py-12">
        {state.posts.map((p) => (
          <Link key={p.id} to="/insights/$slug" params={{ slug: p.slug }} className="rounded-2xl border border-line bg-paper p-6">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">
              {p.category} · {p.date}
            </p>
            <h2 className="mt-2 text-3xl">{p.title}</h2>
            <p className="mt-2 text-muted">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </Shell>
  );
}
