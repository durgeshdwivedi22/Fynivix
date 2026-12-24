import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/contact")({ component: Contact });

function Contact() {
  const { state, addInquiry } = useSite();
  const [done, setDone] = useState("");
  const [kind, setKind] = useState("quote");

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;
    addInquiry({ name, email, company, message, kind });
    setDone(kind === "quote" ? "Quote request received." : "Message received.");
    e.currentTarget.reset();
  }

  return (
    <Shell>
      <PageHead kicker="Contact" title="Tell us what needs to exist." body={`${state.settings.email} · ${state.settings.phone}`} />
      <form onSubmit={onSubmit} className="container-page grid max-w-2xl gap-4 py-12">
        <div className="flex gap-2">
          {[
            ["quote", "Request a quote"],
            ["contact", "General note"],
          ].map(([k, label]) => (
            <button
              type="button"
              key={k}
              onClick={() => setKind(k)}
              className={`rounded-full px-4 py-2 text-sm ${kind === k ? "bg-ink text-bg" : "border border-line"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input name="name" required placeholder="Name" className="h-12 rounded-xl border border-line bg-paper px-4" />
        <input name="email" type="email" required placeholder="Work email" className="h-12 rounded-xl border border-line bg-paper px-4" />
        <input name="company" placeholder="Company" className="h-12 rounded-xl border border-line bg-paper px-4" />
        <textarea name="message" required rows={5} placeholder="What are you trying to ship?" className="rounded-xl border border-line bg-paper px-4 py-3" />
        <button className="h-12 rounded-full bg-brass text-paper hover:bg-brass-deep">Send</button>
        {done && <p className="text-sm text-forest">{done} It is in the content desk.</p>}
      </form>
    </Shell>
  );
}
