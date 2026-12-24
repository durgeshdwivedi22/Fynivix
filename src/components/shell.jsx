import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/lib/site-store.jsx";

const MENUS = [
  {
    label: "Company",
    to: "/about",
    items: [
      ["About us", "/about", "Who we are and how we work."],
      ["Our approach", "/about", "Discover, build, test, support."],
      ["Newsroom", "/insights", "Notes from engineering."],
    ],
  },
  {
    label: "Solutions",
    to: "/services",
    items: [
      ["Artificial intelligence", "/services/ai-products", "Agents, automation, and applied models."],
      ["Software engineering", "/services/custom-software", "Platforms your team can run."],
      ["Cloud and security", "/services/ai-automation", "Delivery with an exception path."],
    ],
  },
  {
    label: "Products",
    to: "/products",
    items: [
      ["AI software", "/products", "Tools you can license."],
      ["SaaS applications", "/products", "Catalogue, pricing, and checkout."],
      ["Custom software", "/contact", "A quote, not a sticker price."],
    ],
  },
  {
    label: "Industries",
    to: "/work",
    items: [
      ["Selected work", "/work", "Publish real case studies from the desk."],
      ["Healthcare", "/work", "Placeholder until a study is added."],
      ["Finance", "/work", "Placeholder until a study is added."],
    ],
  },
  {
    label: "Resources",
    to: "/insights",
    items: [
      ["Insights", "/insights", "Practice notes."],
      ["Contact", "/contact", "Project, demo, or partnership."],
      ["Content desk", "/admin", "Edit the live site."],
    ],
  },
];

export function Shell({ children }) {
  const { state, cart } = useSite();
  const s = state.settings;
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const path = useRouterState({ select: (r) => r.location.pathname });
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const hits = q.trim()
    ? state.products.filter((p) => (p.name + p.summary).toLowerCase().includes(q.toLowerCase()) && p.published).slice(0, 5)
    : [];

  return (
    <div className="min-h-screen bg-bg text-ink" onMouseLeave={() => setMega(null)}>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
        <div className="container-page flex h-16 items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-sm bg-brass text-xs font-semibold text-bg">
              {s.logoMark.slice(0, 2)}
            </span>
            <span className="font-display text-lg tracking-tight">{s.company}</span>
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            <Link to="/" className={`px-3 py-2 text-sm ${path === "/" ? "text-brass" : "text-muted hover:text-ink"}`}>
              Home
            </Link>
            {MENUS.map((menu) => (
              <button
                key={menu.label}
                className={`px-3 py-2 text-sm ${mega === menu.label ? "text-brass" : "text-muted hover:text-ink"}`}
                onMouseEnter={() => setMega(menu.label)}
                onFocus={() => setMega(menu.label)}
              >
                {menu.label}
              </button>
            ))}
            <Link to="/contact" className={`px-3 py-2 text-sm ${path.startsWith("/contact") ? "text-brass" : "text-muted hover:text-ink"}`}>
              Contact
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button aria-label="Search" className="grid size-10 place-items-center rounded-full border border-line" onClick={() => setSearchOpen(true)}>
              <Search size={16} />
            </button>
            <Link to="/cart" className="hidden rounded-full border border-line px-3 py-2 text-sm sm:inline">
              Cart{count ? ` ${count}` : ""}
            </Link>
            <Link to="/admin" className="hidden text-sm text-muted hover:text-ink md:inline">
              Client login
            </Link>
            <Link to="/contact" className="hidden rounded-full bg-brass px-4 py-2 text-sm font-medium text-bg hover:bg-brass-deep sm:inline">
              {s.ctaLabel}
            </Link>
            <button className="grid size-10 place-items-center rounded-full border border-line lg:hidden" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
        {mega && (
          <div className="hidden border-t border-line bg-bg-deep lg:block" onMouseEnter={() => setMega(mega)}>
            <div className="container-page grid grid-cols-3 gap-4 py-6">
              {MENUS.find((m) => m.label === mega)?.items.map(([title, to, blurb]) => (
                <Link key={title} to={to} onClick={() => setMega(null)} className="rounded-xl border border-transparent p-4 hover:border-brass/40 hover:bg-paper">
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm text-muted">{blurb}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
        {open && (
          <div className="border-t border-line bg-bg px-4 py-3 lg:hidden">
            <Link to="/" onClick={() => setOpen(false)} className="block py-3">Home</Link>
            {MENUS.map((menu) => (
              <div key={menu.label} className="border-t border-line py-2">
                <p className="py-2 text-xs uppercase tracking-[0.16em] text-faint">{menu.label}</p>
                {menu.items.map(([title, to]) => (
                  <Link key={title} to={to} onClick={() => setOpen(false)} className="block py-2 text-muted">
                    {title}
                  </Link>
                ))}
              </div>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="block py-3 text-brass">Contact</Link>
          </div>
        )}
      </header>
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 p-4" onClick={() => setSearchOpen(false)}>
          <div className="mx-auto mt-20 max-w-xl rounded-2xl border border-line bg-paper p-4" onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              className="h-12 w-full rounded-xl border border-line bg-bg px-4"
            />
            <ul className="mt-3">
              {hits.map((p) => (
                <li key={p.id}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} onClick={() => setSearchOpen(false)} className="block py-2 text-sm hover:text-brass">
                    {p.name}
                  </Link>
                </li>
              ))}
              {q && hits.length === 0 && <li className="py-2 text-sm text-faint">No published product matches.</li>}
            </ul>
          </div>
        </div>
      )}
      <main>{children}</main>
      <footer className="mt-24 border-t border-line bg-bg-deep">
        <div className="container-page grid gap-10 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl">{s.company}</p>
            <p className="mt-3 max-w-sm text-sm text-muted">{s.tagline}</p>
          </div>
          <div className="text-sm text-muted">
            <p>{s.email}</p>
            <p className="mt-1">{s.phone}</p>
            <p className="mt-1">{s.address}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-muted">
            <Link to="/services" className="hover:text-brass">Solutions</Link>
            <Link to="/products" className="hover:text-brass">Products</Link>
            <Link to="/admin" className="hover:text-brass">Content desk</Link>
          </div>
        </div>
        <p className="container-page border-t border-line py-4 text-xs text-faint">
          © {new Date().getFullYear()} {s.company}. Logos, certifications, and results stay empty until you publish them.
        </p>
      </footer>
    </div>
  );
}

export function PageHead({ kicker, title, body }) {
  return (
    <header className="border-b border-line">
      <div className="container-page py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.22em] text-brass">{kicker}</p>
        <h1 className="mt-4 max-w-3xl text-4xl uppercase md:text-6xl">{title}</h1>
        {body && <p className="mt-5 max-w-2xl text-lg text-muted">{body}</p>}
      </div>
    </header>
  );
}
