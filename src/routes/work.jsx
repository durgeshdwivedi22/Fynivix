import { createFileRoute } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/work")({ component: Work });

function Work() {
  const { state } = useSite();
  return (
    <Shell>
      <PageHead
        kicker="Work"
        title="A short list, on purpose."
        body="We publish the engagements we can talk about. The pattern is the same: a system people still open a year later."
      />
      <div className="container-page divide-y divide-line py-6">
        {state.projects.map((p) => (
          <article key={p.id} className="grid gap-3 py-8 md:grid-cols-12">
            <p className="text-sm text-brass md:col-span-3">
              {p.client}
              <span className="mt-1 block text-muted">{p.sector}</span>
            </p>
            <div className="md:col-span-6">
              <h2 className="text-3xl">{p.title}</h2>
              <p className="mt-2 text-muted">{p.summary}</p>
            </div>
            <p className="text-sm md:col-span-3">{p.result}</p>
          </article>
        ))}
      </div>
    </Shell>
  );
}
