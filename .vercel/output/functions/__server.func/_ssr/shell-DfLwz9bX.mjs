import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, f as useRouterState, qt as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Search, s as Menu, t as X } from "../_libs/lucide-react.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/shell-DfLwz9bX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MENUS = [
	{
		label: "Company",
		to: "/about",
		items: [
			[
				"About us",
				"/about",
				"Who we are and how we work."
			],
			[
				"Our approach",
				"/about",
				"Discover, build, test, support."
			],
			[
				"Newsroom",
				"/insights",
				"Notes from engineering."
			]
		]
	},
	{
		label: "Solutions",
		to: "/services",
		items: [
			[
				"Artificial intelligence",
				"/services/ai-products",
				"Agents, automation, and applied models."
			],
			[
				"Software engineering",
				"/services/custom-software",
				"Platforms your team can run."
			],
			[
				"Cloud and security",
				"/services/ai-automation",
				"Delivery with an exception path."
			]
		]
	},
	{
		label: "Products",
		to: "/products",
		items: [
			[
				"AI software",
				"/products",
				"Tools you can license."
			],
			[
				"SaaS applications",
				"/products",
				"Catalogue, pricing, and checkout."
			],
			[
				"Custom software",
				"/contact",
				"A quote, not a sticker price."
			]
		]
	},
	{
		label: "Industries",
		to: "/work",
		items: [
			[
				"Selected work",
				"/work",
				"Publish real case studies from the desk."
			],
			[
				"Healthcare",
				"/work",
				"Placeholder until a study is added."
			],
			[
				"Finance",
				"/work",
				"Placeholder until a study is added."
			]
		]
	},
	{
		label: "Resources",
		to: "/insights",
		items: [
			[
				"Insights",
				"/insights",
				"Practice notes."
			],
			[
				"Contact",
				"/contact",
				"Project, demo, or partnership."
			],
			[
				"Content desk",
				"/admin",
				"Edit the live site."
			]
		]
	}
];
function Shell({ children }) {
	const { state, cart } = useSite();
	const s = state.settings;
	const [open, setOpen] = (0, import_react.useState)(false);
	const [mega, setMega] = (0, import_react.useState)(null);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	const path = useRouterState({ select: (r) => r.location.pathname });
	const count = cart.reduce((n, l) => n + l.qty, 0);
	const hits = q.trim() ? state.products.filter((p) => (p.name + p.summary).toLowerCase().includes(q.toLowerCase()) && p.published).slice(0, 5) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-ink",
		onMouseLeave: () => setMega(null),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container-page flex h-16 items-center gap-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-8 place-items-center rounded-sm bg-brass text-xs font-semibold text-bg",
									children: s.logoMark.slice(0, 2)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg tracking-tight",
									children: s.company
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "hidden flex-1 items-center justify-center gap-1 lg:flex",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/",
										className: `px-3 py-2 text-sm ${path === "/" ? "text-brass" : "text-muted hover:text-ink"}`,
										children: "Home"
									}),
									MENUS.map((menu) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: `px-3 py-2 text-sm ${mega === menu.label ? "text-brass" : "text-muted hover:text-ink"}`,
										onMouseEnter: () => setMega(menu.label),
										onFocus: () => setMega(menu.label),
										children: menu.label
									}, menu.label)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										className: `px-3 py-2 text-sm ${path.startsWith("/contact") ? "text-brass" : "text-muted hover:text-ink"}`,
										children: "Contact"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "Search",
										className: "grid size-10 place-items-center rounded-full border border-line",
										onClick: () => setSearchOpen(true),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/cart",
										className: "hidden rounded-full border border-line px-3 py-2 text-sm sm:inline",
										children: ["Cart", count ? ` ${count}` : ""]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/admin",
										className: "hidden text-sm text-muted hover:text-ink md:inline",
										children: "Client login"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										className: "hidden rounded-full bg-brass px-4 py-2 text-sm font-medium text-bg hover:bg-brass-deep sm:inline",
										children: s.ctaLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "grid size-10 place-items-center rounded-full border border-line lg:hidden",
										"aria-label": "Menu",
										onClick: () => setOpen((v) => !v),
										children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 16 })
									})
								]
							})
						]
					}),
					mega && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden border-t border-line bg-bg-deep lg:block",
						onMouseEnter: () => setMega(mega),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container-page grid grid-cols-3 gap-4 py-6",
							children: MENUS.find((m) => m.label === mega)?.items.map(([title, to, blurb]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to,
								onClick: () => setMega(null),
								className: "rounded-xl border border-transparent p-4 hover:border-brass/40 hover:bg-paper",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: blurb
								})]
							}, title))
						})
					}),
					open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-line bg-bg px-4 py-3 lg:hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								onClick: () => setOpen(false),
								className: "block py-3",
								children: "Home"
							}),
							MENUS.map((menu) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-line py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "py-2 text-xs uppercase tracking-[0.16em] text-faint",
									children: menu.label
								}), menu.items.map(([title, to]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to,
									onClick: () => setOpen(false),
									className: "block py-2 text-muted",
									children: title
								}, title))]
							}, menu.label)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								onClick: () => setOpen(false),
								className: "block py-3 text-brass",
								children: "Contact"
							})
						]
					})
				]
			}),
			searchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/70 p-4",
				onClick: () => setSearchOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-20 max-w-xl rounded-2xl border border-line bg-paper p-4",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoFocus: true,
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search products",
						className: "h-12 w-full rounded-xl border border-line bg-bg px-4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3",
						children: [hits.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products/$slug",
							params: { slug: p.slug },
							onClick: () => setSearchOpen(false),
							className: "block py-2 text-sm hover:text-brass",
							children: p.name
						}) }, p.id)), q && hits.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-2 text-sm text-faint",
							children: "No published product matches."
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mt-24 border-t border-line bg-bg-deep",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-page grid gap-10 py-14 md:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl",
								children: s.company
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-sm text-sm text-muted",
								children: s.tagline
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.email }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: s.phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1",
									children: s.address
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/services",
									className: "hover:text-brass",
									children: "Solutions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/products",
									className: "hover:text-brass",
									children: "Products"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/admin",
									className: "hover:text-brass",
									children: "Content desk"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "container-page border-t border-line py-4 text-xs text-faint",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						s.company,
						". Logos, certifications, and results stay empty until you publish them."
					]
				})]
			})
		]
	});
}
function PageHead({ kicker, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "border-b border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page py-16 md:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.22em] text-brass",
					children: kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl text-4xl uppercase md:text-6xl",
					children: title
				}),
				body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-lg text-muted",
					children: body
				})
			]
		})
	});
}
export { Shell as n, PageHead as t };
