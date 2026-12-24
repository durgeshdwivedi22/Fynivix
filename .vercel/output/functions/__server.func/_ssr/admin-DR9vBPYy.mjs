import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, qt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { t as inr } from "./utils-ptdQefJE.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-DR9vBPYy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			onChange: (e) => onChange(e.target.value),
			className: "mt-1 h-11 w-full rounded-xl border border-line bg-paper px-3"
		})]
	});
}
function Admin() {
	const { state, admin, signInAdmin, signOutAdmin, updateSettings, upsertProduct, removeProduct, upsertService, upsertStep, upsertTech } = useSite();
	const [password, setPassword] = (0, import_react.useState)("");
	const [bad, setBad] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("site");
	const s = state.settings;
	if (!admin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "Content desk",
			title: "Editors only.",
			body: "Desk password for this preview: fynivix"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "container-page flex max-w-md gap-2 py-10",
			onSubmit: (e) => {
				e.preventDefault();
				setBad(!signInAdmin(password));
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "password",
				value: password,
				onChange: (e) => setPassword(e.target.value),
				className: "h-12 flex-1 rounded-xl border border-line bg-paper px-4",
				placeholder: "Password"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "rounded-full bg-ink px-5 text-bg",
				children: "Enter"
			})]
		}),
		bad && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "container-page text-sm text-brass",
			children: "That password does not open the desk."
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Content desk",
		title: "What the public site reads.",
		body: "Changes save in this browser and show on the live pages immediately."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-page py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [[
					["site", "Website"],
					["products", "Products"],
					["services", "Services"],
					["inbox", "Inbox"],
					["orders", "Orders"],
					["process", "Process"],
					["stack", "Technology"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setTab(id),
					className: `rounded-full px-4 py-2 text-sm ${tab === id ? "bg-ink text-bg" : "border border-line"}`,
					children: label
				}, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: signOutAdmin,
					className: "ml-auto text-sm text-muted",
					children: "Sign out"
				})]
			}),
			tab === "site" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid max-w-2xl gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Company",
						value: s.company,
						onChange: (v) => updateSettings({ company: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Logo letters",
						value: s.logoMark,
						onChange: (v) => updateSettings({ logoMark: v.slice(0, 3) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Tagline",
						value: s.tagline,
						onChange: (v) => updateSettings({ tagline: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Hero kicker",
						value: s.heroKicker,
						onChange: (v) => updateSettings({ heroKicker: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: "Hero title"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: s.heroTitle,
							onChange: (e) => updateSettings({ heroTitle: e.target.value }),
							className: "mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2",
							rows: 3
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: "Hero description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: s.heroBody,
							onChange: (e) => updateSettings({ heroBody: e.target.value }),
							className: "mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2",
							rows: 4
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "CTA label",
						value: s.ctaLabel,
						onChange: (v) => updateSettings({ ctaLabel: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Email",
						value: s.email,
						onChange: (v) => updateSettings({ email: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Phone",
						value: s.phone,
						onChange: (v) => updateSettings({ phone: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Address",
						value: s.address,
						onChange: (v) => updateSettings({ address: v })
					})
				]
			}),
			tab === "products" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "w-fit rounded-full bg-brass px-4 py-2 text-sm text-paper",
					onClick: () => upsertProduct({
						id: crypto.randomUUID(),
						slug: `product-${Date.now()}`,
						name: "New product",
						category: "Platform",
						summary: "Short line for the catalogue.",
						description: "Longer description for the product page.",
						price: 99e3,
						features: ["Editable from this desk"],
						published: false
					}),
					children: "Add product"
				}), state.products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 rounded-2xl border border-line bg-paper p-4 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Name",
							value: p.name,
							onChange: (v) => upsertProduct({
								...p,
								name: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Slug",
							value: p.slug,
							onChange: (v) => upsertProduct({
								...p,
								slug: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							value: p.category,
							onChange: (v) => upsertProduct({
								...p,
								category: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Price INR",
							value: String(p.price),
							onChange: (v) => upsertProduct({
								...p,
								price: Number(v) || 0
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: "Summary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: p.summary,
								onChange: (e) => upsertProduct({
									...p,
									summary: e.target.value
								}),
								className: "mt-1 h-11 w-full rounded-xl border border-line px-3"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: p.published,
									onChange: (e) => upsertProduct({
										...p,
										published: e.target.checked
									})
								}),
								"Published · ",
								inr(p.price)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "text-left text-sm text-brass",
							onClick: () => removeProduct(p.id),
							children: "Remove"
						})
					]
				}, p.id))]
			}),
			tab === "services" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4",
				children: state.services.map((svc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 rounded-2xl border border-line bg-paper p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Name",
							value: svc.name,
							onChange: (v) => upsertService({
								...svc,
								name: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Summary",
							value: svc.summary,
							onChange: (v) => upsertService({
								...svc,
								summary: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: svc.published,
								onChange: (e) => upsertService({
									...svc,
									published: e.target.checked
								})
							}), "Published"]
						})
					]
				}, svc.id))
			}),
			tab === "inbox" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-3",
				children: [state.inquiries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted",
					children: "No messages yet. The contact form writes here."
				}), state.inquiries.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-line bg-paper p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-[0.14em] text-brass",
							children: i.kind
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-medium",
							children: [
								i.name,
								" · ",
								i.company || "—"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: i.email
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: i.message
						})
					]
				}, i.id))]
			}),
			tab === "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-3",
				children: [state.orders.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted",
					children: "No orders yet."
				}), state.orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-line bg-paper p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium",
						children: [
							o.id,
							" · ",
							inr(o.total)
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							o.name,
							" · ",
							o.email,
							" · ",
							o.status
						]
					})]
				}, o.id))]
			}),
			tab === "process" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "w-fit rounded-full bg-brass px-4 py-2 text-sm text-bg",
					onClick: () => upsertStep({
						id: crypto.randomUUID(),
						order: (state.steps?.length || 0) + 1,
						title: "New step",
						body: "Describe what happens in this step.",
						icon: "Search",
						enabled: true
					}),
					children: "Add step"
				}), (state.steps || []).map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 rounded-2xl border border-line bg-paper p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Order",
							value: String(step.order),
							onChange: (v) => upsertStep({
								...step,
								order: Number(v) || 0
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Title",
							value: step.title,
							onChange: (v) => upsertStep({
								...step,
								title: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Icon",
							value: step.icon,
							onChange: (v) => upsertStep({
								...step,
								icon: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: step.body,
								onChange: (e) => upsertStep({
									...step,
									body: e.target.value
								}),
								className: "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2",
								rows: 3
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: step.enabled,
								onChange: (e) => upsertStep({
									...step,
									enabled: e.target.checked
								})
							}), "Published"]
						})
					]
				}, step.id))]
			}),
			tab === "stack" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "w-fit rounded-full bg-brass px-4 py-2 text-sm text-bg",
					onClick: () => upsertTech({
						id: crypto.randomUUID(),
						category: "Frontend",
						name: "New technology",
						mark: "Nw",
						body: "Short description of how it is used.",
						enabled: false
					}),
					children: "Add technology"
				}), (state.technologies || []).map((tech) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 rounded-2xl border border-line bg-paper p-4 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Name",
							value: tech.name,
							onChange: (v) => upsertTech({
								...tech,
								name: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							value: tech.category,
							onChange: (v) => upsertTech({
								...tech,
								category: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Mark",
							value: tech.mark,
							onChange: (v) => upsertTech({
								...tech,
								mark: v.slice(0, 3)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: tech.body,
								onChange: (e) => upsertTech({
									...tech,
									body: e.target.value
								}),
								className: "mt-1 h-11 w-full rounded-xl border border-line bg-bg px-3"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: tech.enabled,
								onChange: (e) => upsertTech({
									...tech,
									enabled: e.target.checked
								})
							}), "Published"]
						})
					]
				}, tech.id))]
			})
		]
	})] });
}
export { Admin as component };
