import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHead, Shell } from "@/components/shell.jsx";
import { inr } from "@/lib/utils.js";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/admin")({ component: Admin });

function Field({ label, value, onChange }) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 h-11 w-full rounded-xl border border-line bg-paper px-3" />
    </label>
  );
}

function Admin() {
  const { state, admin, signInAdmin, signOutAdmin, updateSettings, upsertProduct, removeProduct, upsertService, upsertStep, upsertTech } = useSite();
  const [password, setPassword] = useState("");
  const [bad, setBad] = useState(false);
  const [tab, setTab] = useState("site");
  const s = state.settings;

  if (!admin) {
    return (
      <Shell>
        <PageHead kicker="Content desk" title="Editors only." body="Desk password for this preview: fynivix" />
        <form
          className="container-page flex max-w-md gap-2 py-10"
          onSubmit={(e) => {
            e.preventDefault();
            setBad(!signInAdmin(password));
          }}
        >
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 flex-1 rounded-xl border border-line bg-paper px-4" placeholder="Password" />
          <button className="rounded-full bg-ink px-5 text-bg">Enter</button>
        </form>
        {bad && <p className="container-page text-sm text-brass">That password does not open the desk.</p>}
      </Shell>
    );
  }

  return (
    <Shell>
      <PageHead kicker="Content desk" title="What the public site reads." body="Changes save in this browser and show on the live pages immediately." />
      <div className="container-page py-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            ["site", "Website"],
            ["products", "Products"],
            ["services", "Services"],
            ["inbox", "Inbox"],
            ["orders", "Orders"],
            ["process", "Process"],
            ["stack", "Technology"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`rounded-full px-4 py-2 text-sm ${tab === id ? "bg-ink text-bg" : "border border-line"}`}>
              {label}
            </button>
          ))}
          <button onClick={signOutAdmin} className="ml-auto text-sm text-muted">
            Sign out
          </button>
        </div>

        {tab === "site" && (
          <div className="mt-8 grid max-w-2xl gap-4">
            <Field label="Company" value={s.company} onChange={(v) => updateSettings({ company: v })} />
            <Field label="Logo letters" value={s.logoMark} onChange={(v) => updateSettings({ logoMark: v.slice(0, 3) })} />
            <Field label="Tagline" value={s.tagline} onChange={(v) => updateSettings({ tagline: v })} />
            <Field label="Hero kicker" value={s.heroKicker} onChange={(v) => updateSettings({ heroKicker: v })} />
            <label className="block text-sm">
              <span className="text-muted">Hero title</span>
              <textarea value={s.heroTitle} onChange={(e) => updateSettings({ heroTitle: e.target.value })} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2" rows={3} />
            </label>
            <label className="block text-sm">
              <span className="text-muted">Hero description</span>
              <textarea value={s.heroBody} onChange={(e) => updateSettings({ heroBody: e.target.value })} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2" rows={4} />
            </label>
            <Field label="CTA label" value={s.ctaLabel} onChange={(v) => updateSettings({ ctaLabel: v })} />
            <Field label="Email" value={s.email} onChange={(v) => updateSettings({ email: v })} />
            <Field label="Phone" value={s.phone} onChange={(v) => updateSettings({ phone: v })} />
            <Field label="Address" value={s.address} onChange={(v) => updateSettings({ address: v })} />
          </div>
        )}

        {tab === "products" && (
          <div className="mt-8 grid gap-4">
            <button
              className="w-fit rounded-full bg-brass px-4 py-2 text-sm text-paper"
              onClick={() =>
                upsertProduct({
                  id: crypto.randomUUID(),
                  slug: `product-${Date.now()}`,
                  name: "New product",
                  category: "Platform",
                  summary: "Short line for the catalogue.",
                  description: "Longer description for the product page.",
                  price: 99000,
                  features: ["Editable from this desk"],
                  published: false,
                })
              }
            >
              Add product
            </button>
            {state.products.map((p) => (
              <div key={p.id} className="grid gap-3 rounded-2xl border border-line bg-paper p-4 md:grid-cols-2">
                <Field label="Name" value={p.name} onChange={(v) => upsertProduct({ ...p, name: v })} />
                <Field label="Slug" value={p.slug} onChange={(v) => upsertProduct({ ...p, slug: v })} />
                <Field label="Category" value={p.category} onChange={(v) => upsertProduct({ ...p, category: v })} />
                <Field label="Price INR" value={String(p.price)} onChange={(v) => upsertProduct({ ...p, price: Number(v) || 0 })} />
                <label className="text-sm md:col-span-2">
                  <span className="text-muted">Summary</span>
                  <input value={p.summary} onChange={(e) => upsertProduct({ ...p, summary: e.target.value })} className="mt-1 h-11 w-full rounded-xl border border-line px-3" />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={p.published} onChange={(e) => upsertProduct({ ...p, published: e.target.checked })} />
                  Published · {inr(p.price)}
                </label>
                <button className="text-left text-sm text-brass" onClick={() => removeProduct(p.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "services" && (
          <div className="mt-8 grid gap-4">
            {state.services.map((svc) => (
              <div key={svc.id} className="grid gap-3 rounded-2xl border border-line bg-paper p-4">
                <Field label="Name" value={svc.name} onChange={(v) => upsertService({ ...svc, name: v })} />
                <Field label="Summary" value={svc.summary} onChange={(v) => upsertService({ ...svc, summary: v })} />
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={svc.published} onChange={(e) => upsertService({ ...svc, published: e.target.checked })} />
                  Published
                </label>
              </div>
            ))}
          </div>
        )}

        {tab === "inbox" && (
          <div className="mt-8 grid gap-3">
            {state.inquiries.length === 0 && <p className="text-muted">No messages yet. The contact form writes here.</p>}
            {state.inquiries.map((i) => (
              <article key={i.id} className="rounded-2xl border border-line bg-paper p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-brass">{i.kind}</p>
                <p className="mt-1 font-medium">{i.name} · {i.company || "—"}</p>
                <p className="text-sm text-muted">{i.email}</p>
                <p className="mt-2">{i.message}</p>
              </article>
            ))}
          </div>
        )}

        {tab === "orders" && (
          <div className="mt-8 grid gap-3">
            {state.orders.length === 0 && <p className="text-muted">No orders yet.</p>}
            {state.orders.map((o) => (
              <article key={o.id} className="rounded-2xl border border-line bg-paper p-4">
                <p className="font-medium">{o.id} · {inr(o.total)}</p>
                <p className="text-sm text-muted">{o.name} · {o.email} · {o.status}</p>
              </article>
            ))}
          </div>
        )}

        {tab === "process" && (
          <div className="mt-8 grid gap-4">
            <button
              className="w-fit rounded-full bg-brass px-4 py-2 text-sm text-bg"
              onClick={() =>
                upsertStep({
                  id: crypto.randomUUID(),
                  order: (state.steps?.length || 0) + 1,
                  title: "New step",
                  body: "Describe what happens in this step.",
                  icon: "Search",
                  enabled: true,
                })
              }
            >
              Add step
            </button>
            {(state.steps || []).map((step) => (
              <div key={step.id} className="grid gap-3 rounded-2xl border border-line bg-paper p-4">
                <Field label="Order" value={String(step.order)} onChange={(v) => upsertStep({ ...step, order: Number(v) || 0 })} />
                <Field label="Title" value={step.title} onChange={(v) => upsertStep({ ...step, title: v })} />
                <Field label="Icon" value={step.icon} onChange={(v) => upsertStep({ ...step, icon: v })} />
                <label className="text-sm">
                  <span className="text-muted">Description</span>
                  <textarea value={step.body} onChange={(e) => upsertStep({ ...step, body: e.target.value })} className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2" rows={3} />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={step.enabled} onChange={(e) => upsertStep({ ...step, enabled: e.target.checked })} />
                  Published
                </label>
              </div>
            ))}
          </div>
        )}

        {tab === "stack" && (
          <div className="mt-8 grid gap-4">
            <button
              className="w-fit rounded-full bg-brass px-4 py-2 text-sm text-bg"
              onClick={() =>
                upsertTech({
                  id: crypto.randomUUID(),
                  category: "Frontend",
                  name: "New technology",
                  mark: "Nw",
                  body: "Short description of how it is used.",
                  enabled: false,
                })
              }
            >
              Add technology
            </button>
            {(state.technologies || []).map((tech) => (
              <div key={tech.id} className="grid gap-3 rounded-2xl border border-line bg-paper p-4 md:grid-cols-2">
                <Field label="Name" value={tech.name} onChange={(v) => upsertTech({ ...tech, name: v })} />
                <Field label="Category" value={tech.category} onChange={(v) => upsertTech({ ...tech, category: v })} />
                <Field label="Mark" value={tech.mark} onChange={(v) => upsertTech({ ...tech, mark: v.slice(0, 3) })} />
                <label className="text-sm md:col-span-2">
                  <span className="text-muted">Description</span>
                  <input value={tech.body} onChange={(e) => upsertTech({ ...tech, body: e.target.value })} className="mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3" />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={tech.enabled} onChange={(e) => upsertTech({ ...tech, enabled: e.target.checked })} />
                  Published
                </label>
              </div>
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}
