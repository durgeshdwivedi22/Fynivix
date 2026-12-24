import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/services/$slug")({ component: ServicePage });

function ServicePage() {
  const { slug } = Route.useParams();
  const { state } = useSite();
  const svc = state.services.find((s) => s.slug === slug && s.published);
  if (!svc) {
    return (
      <Shell>
        <PageHead kicker="Services" title="Not published" />
      </Shell>
    );
  }
  return (
    <Shell>
      <PageHead kicker="Service" title={svc.name} body={svc.summary} />
      <article className="container-page grid gap-10 py-12 md:grid-cols-3">
        <p className="text-lg md:col-span-2">{svc.description}</p>
        <ul className="rounded-2xl bg-forest p-6 text-cream">
          {svc.outcomes.map((o) => (
            <li key={o} className="border-b border-white/15 py-3 last:border-0">
              {o}
            </li>
          ))}
          <Link to="/contact" className="mt-4 inline-block rounded-full bg-cream px-4 py-2 text-sm text-forest">
            Talk about this
          </Link>
        </ul>
      </article>
    </Shell>
  );
}
