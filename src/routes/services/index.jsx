import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/services/")({ component: Services });

function Services() {
  const { state } = useSite();
  return (
    <Shell>
      <PageHead
        kicker="Services"
        title="Engagements with a named outcome."
        body="Six practices. Each one ends with something your team can operate."
      />
      <div className="container-page grid gap-4 py-12 md:grid-cols-2">
        {state.services
          .filter((s) => s.published)
          .map((s) => (
            <Link
              key={s.id}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="rounded-2xl border border-line bg-paper p-6 hover:border-ink"
            >
              <h2 className="text-3xl">{s.name}</h2>
              <p className="mt-3 text-muted">{s.summary}</p>
            </Link>
          ))}
      </div>
    </Shell>
  );
}
