import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, qt as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as motion } from "../_libs/framer-motion+[...].mjs";
import { a as Rocket, c as Map, d as ArrowUpRight, i as Search, l as LifeBuoy, o as PenTool, r as ShieldCheck, u as Code } from "../_libs/lucide-react.mjs";
import { n as Shell } from "./shell-DfLwz9bX.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CQZeIloo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	Search,
	Map,
	PenTool,
	Code,
	ShieldCheck,
	Rocket,
	LifeBuoy
};
function ProcessSection() {
	const { state } = useSite();
	const steps = [...state.steps || []].filter((s) => s.enabled).sort((a, b) => a.order - b.order);
	const [active, setActive] = (0, import_react.useState)(0);
	const current = steps[active] || steps[0];
	if (!current) return null;
	const Icon = ICONS[current.icon] || Search;
	const progress = (active + 1) / steps.length * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.section, {
		className: "border-y border-line bg-bg",
		initial: {
			opacity: 0,
			y: 24
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			amount: .2
		},
		transition: { duration: .5 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.22em] text-brass",
					children: "Our development process"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 max-w-3xl text-4xl uppercase md:text-5xl",
					children: "From vision to reality."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-muted",
					children: "Every great product begins with a clear vision. Our structured engineering process transforms ideas into powerful digital experiences."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 hidden md:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative h-px bg-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							className: "absolute left-0 top-0 h-px bg-brass",
							animate: { width: `${progress}%` },
							transition: { duration: .35 }
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-7 gap-2",
						children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActive(i),
							className: `rounded-xl border px-2 py-3 text-left ${i === active ? "border-brass bg-paper shadow-[0_0_24px_rgba(231,177,90,0.16)]" : "border-line"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs ${i === active ? "text-brass" : "text-faint"}`,
								children: String(i + 1).padStart(2, "0")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-sm font-medium",
								children: step.title
							})]
						}, step.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 space-y-2 md:hidden",
					children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActive(i),
						className: `flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${i === active ? "border-brass bg-paper" : "border-line"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-brass",
							children: String(i + 1).padStart(2, "0")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step.title })]
					}, step.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 8
					},
					animate: {
						opacity: 1,
						y: 0
					},
					className: "mt-8 grid gap-6 rounded-2xl border border-line bg-paper p-6 md:grid-cols-[auto_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-12 place-items-center rounded-xl border border-brass/40 text-brass",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 20 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs uppercase tracking-[0.18em] text-brass",
						children: [
							String(active + 1).padStart(2, "0"),
							" — ",
							current.title
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-lg text-muted",
						children: current.body
					})] })]
				}, current.id)
			]
		})
	});
}
function EcosystemSection() {
	const { state } = useSite();
	const items = (state.technologies || []).filter((t) => t.enabled);
	const categories = [...new Set(items.map((t) => t.category))];
	const [cat, setCat] = (0, import_react.useState)(categories[0] || "");
	const visible = items.filter((t) => t.category === cat);
	const [picked, setPicked] = (0, import_react.useState)(visible[0]?.id || "");
	const selected = items.find((t) => t.id === picked) || visible[0];
	function chooseCat(next) {
		setCat(next);
		const first = items.find((t) => t.category === next);
		if (first) setPicked(first.id);
	}
	if (!categories.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden border-b border-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0 opacity-30",
			style: {
				backgroundImage: "linear-gradient(#2a2e3d 1px, transparent 1px), linear-gradient(90deg, #2a2e3d 1px, transparent 1px)",
				backgroundSize: "56px 56px"
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page relative py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.22em] text-brass",
					children: "Our technology ecosystem"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 max-w-3xl text-4xl uppercase md:text-5xl",
					children: "Powered by the right technology."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-muted",
					children: "We combine modern engineering tools, intelligent platforms and proven technologies to create digital solutions built for performance, reliability and scale."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex gap-2 overflow-x-auto pb-2",
					role: "tablist",
					children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						role: "tab",
						"aria-selected": c === cat,
						onClick: () => chooseCat(c),
						className: `shrink-0 rounded-full px-4 py-2 text-sm ${c === cat ? "bg-brass text-bg" : "border border-line text-muted"}`,
						children: c
					}, c))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
						children: visible.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setPicked(t.id),
							className: `rounded-2xl border bg-paper p-4 text-left transition hover:shadow-[0_0_24px_rgba(231,177,90,0.16)] ${picked === t.id ? "border-brass" : "border-line"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-lg border border-line font-display text-sm text-brass",
								children: t.mark
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-4 block font-medium",
								children: t.name
							})]
						}, t.id))
					}, cat), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "h-fit rounded-2xl border border-line bg-elevated p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-[0.18em] text-faint",
								children: selected.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-3xl",
								children: selected.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted",
								children: selected.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-xs text-faint",
								children: "Marks are abbreviations, not vendor logos. Replace the short mark in the content desk if you have rights to a mark."
							})
						]
					})]
				})
			]
		})]
	});
}
var fade = {
	hidden: {
		opacity: 0,
		y: 18
	},
	show: {
		opacity: 1,
		y: 0,
		transition: { duration: .55 }
	}
};
function Home() {
	const { state } = useSite();
	const s = state.settings;
	const services = state.services.filter((x) => x.published);
	const products = state.products.filter((x) => x.published).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden border-b border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0 opacity-40",
					style: {
						backgroundImage: "linear-gradient(#2a2e3d 1px, transparent 1px), linear-gradient(90deg, #2a2e3d 1px, transparent 1px)",
						backgroundSize: "72px 72px"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					className: "pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-brass/20 blur-3xl",
					animate: {
						x: [
							0,
							-30,
							10,
							0
						],
						y: [
							0,
							20,
							-10,
							0
						],
						opacity: [
							.35,
							.6,
							.4,
							.35
						]
					},
					transition: {
						duration: 14,
						repeat: 1e400,
						ease: "easeInOut"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					className: "pointer-events-none absolute -left-16 bottom-0 size-72 rounded-full bg-sky-900/30 blur-3xl",
					animate: {
						x: [
							0,
							24,
							0
						],
						opacity: [
							.25,
							.5,
							.25
						]
					},
					transition: {
						duration: 18,
						repeat: 1e400,
						ease: "easeInOut"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-page relative grid gap-12 py-20 md:py-28 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						className: "lg:col-span-8",
						initial: "hidden",
						animate: "show",
						variants: fade,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-[0.28em] text-brass",
								children: s.heroKicker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-6 max-w-4xl text-5xl uppercase md:text-7xl",
								children: s.heroTitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-display text-xl text-ink/90 md:text-2xl",
								children: "Intelligent software. Powerful AI. Limitless possibilities."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-xl text-muted",
								children: s.heroBody
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									className: "inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-medium text-bg hover:bg-brass-deep",
									children: ["Explore our solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									className: "inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-brass",
									children: ["Start your project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.aside, {
						className: "lg:col-span-4",
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: { delay: .2 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-line bg-paper p-6 shadow-[0_0_40px_rgba(231,177,90,0.08)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs uppercase tracking-[0.18em] text-faint",
									children: "Engagement"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-2xl",
									children: "A written scope, then a working slice."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted",
									children: "Custom work is quoted. Licensed products can be added to the cart."
								})
							]
						})
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "border-b border-line bg-bg-deep",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4",
				children: s.stats.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-4xl text-brass",
					children: st.value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: st.label
				})] }, st.label))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "container-page pb-8 text-xs text-faint",
				children: "Figures stay blank until you enter verified numbers in the content desk."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-page py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.22em] text-brass",
					children: "Solutions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 max-w-2xl text-4xl uppercase",
					children: "Technology is the craft. The outcome is the point."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-4 md:grid-cols-3",
					children: services.map((svc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/services/$slug",
						params: { slug: svc.slug },
						className: "group rounded-2xl border border-line bg-paper p-5 transition hover:-translate-y-1 hover:border-brass/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "text-brass transition group-hover:translate-x-1",
								size: 18
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-8 text-2xl",
								children: svc.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: svc.summary
							})
						]
					}, svc.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-line bg-bg-deep",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-4xl uppercase",
						children: "Product marketplace"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products",
						className: "text-sm text-brass",
						children: "View all"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-3",
					children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/products/$slug",
						params: { slug: p.slug },
						className: "rounded-2xl border border-line bg-paper p-5 hover:border-brass/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-[0.16em] text-brass",
								children: p.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 text-2xl",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: p.summary
							})
						]
					}, p.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProcessSection, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EcosystemSection, {})
	] });
}
export { Home as component };
