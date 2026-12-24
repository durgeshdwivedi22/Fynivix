import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/insights-DdATdt5x.js
var import_jsx_runtime = require_jsx_runtime();
function Insights() {
	const { state } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Insights",
		title: "Notes from delivery."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container-page grid gap-4 py-12",
		children: state.posts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/insights/$slug",
			params: { slug: p.slug },
			className: "rounded-2xl border border-line bg-paper p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs uppercase tracking-[0.14em] text-muted",
					children: [
						p.category,
						" · ",
						p.date
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl",
					children: p.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: p.excerpt
				})
			]
		}, p.id))
	})] });
}
export { Insights as component };
