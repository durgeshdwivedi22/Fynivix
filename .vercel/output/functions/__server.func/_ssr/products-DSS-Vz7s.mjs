import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, qt as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { t as inr } from "./utils-ptdQefJE.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/products-DSS-Vz7s.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Products() {
	const { state } = useSite();
	const [q, setQ] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("All");
	const published = state.products.filter((p) => p.published);
	const cats = ["All", ...new Set(published.map((p) => p.category))];
	const list = (0, import_react.useMemo)(() => published.filter((p) => (cat === "All" || p.category === cat) && (p.name + p.summary).toLowerCase().includes(q.toLowerCase())), [
		published,
		cat,
		q
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Products",
		title: "Software you can buy, then make yours.",
		body: "Licences for platforms we already run. Custom work starts with a quote."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-page py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: "Search products",
				className: "h-11 flex-1 rounded-full border border-line bg-paper px-4"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: cats.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCat(c),
					className: `rounded-full px-3 py-2 text-sm ${cat === c ? "bg-ink text-bg" : "border border-line"}`,
					children: c
				}, c))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 grid gap-4 md:grid-cols-2",
			children: [list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/products/$slug",
				params: { slug: p.slug },
				className: "rounded-2xl border border-line bg-paper p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-[0.14em] text-brass",
						children: p.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl",
						children: p.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: p.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 font-medium",
						children: [inr(p.price), " licence"]
					})
				]
			}, p.id)), list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "Nothing matches that filter."
			})]
		})]
	})] });
}
export { Products as component };
