import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  const { state } = useSite();
  return (
    <Shell>
      <PageHead
        kicker="About"
        title={`${state.settings.company} is a product studio, not a staffing bench.`}
        body="Studios in Bengaluru, with delivery partners in London and Singapore. We take a small number of builds each quarter."
      />
      <div className="container-page grid gap-8 py-14 md:grid-cols-3">
        {[
          ["01", "Senior on the account", "The people in the proposal are the people in the stand-up."],
          ["02", "Content you can change", "Sites, catalogues, and proof stay editable after we leave."],
          ["03", "Production, not pilots", "We plan the exception path, the ledger, and the handover."],
        ].map(([n, t, b]) => (
          <div key={n} className="rounded-2xl border border-line bg-paper p-6">
            <p className="text-xs text-brass">{n}</p>
            <h2 className="mt-4 text-2xl">{t}</h2>
            <p className="mt-2 text-muted">{b}</p>
          </div>
        ))}
      </div>
      <div className="container-page pb-8">
        <Link to="/contact" className="text-brass">
          Write to the partners →
        </Link>
      </div>
    </Shell>
  );
}
