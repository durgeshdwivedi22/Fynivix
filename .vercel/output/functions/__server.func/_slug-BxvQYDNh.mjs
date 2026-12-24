import { r as __toESM } from "./_runtime.mjs";
import { S as require_jsx_runtime, qt as require_react, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./_ssr/shell-DfLwz9bX.mjs";
import { t as inr } from "./_ssr/utils-ptdQefJE.mjs";
import { o as useSite, r as Route$2 } from "./_ssr/router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-BxvQYDNh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { slug } = Route$2.useParams();
	const { state, addToCart } = useSite();
	const [added, setAdded] = (0, import_react.useState)(false);
	const p = state.products.find((x) => x.slug === slug && x.published);
	if (!p) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Products",
		title: "Unavailable"
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: p.category,
		title: p.name,
		body: p.summary
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-page grid gap-10 py-12 md:grid-cols-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "md:col-span-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg",
				children: p.description
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-2 sm:grid-cols-2",
				children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-xl border border-line bg-paper px-4 py-3 text-sm",
					children: f
				}, f))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "h-fit rounded-2xl bg-forest p-6 text-cream",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-cream/70",
					children: "Annual licence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-4xl",
					children: inr(p.price)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "mt-6 w-full rounded-full bg-cream py-3 text-sm text-forest",
					onClick: () => {
						addToCart(p.id);
						setAdded(true);
					},
					children: added ? "Added to cart" : "Add to cart"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/cart",
					className: "mt-3 block text-center text-sm text-cream/80",
					children: "Review cart"
				})
			]
		})]
	})] });
}
export { ProductPage as component };
