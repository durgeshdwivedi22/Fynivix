import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/services-Bca1REFT.js
var import_jsx_runtime = require_jsx_runtime();
function Services() {
	const { state } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Services",
		title: "Engagements with a named outcome.",
		body: "Six practices. Each one ends with something your team can operate."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container-page grid gap-4 py-12 md:grid-cols-2",
		children: state.services.filter((s) => s.published).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/services/$slug",
			params: { slug: s.slug },
			className: "rounded-2xl border border-line bg-paper p-6 hover:border-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl",
				children: s.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: s.summary
			})]
		}, s.id))
	})] });
}
export { Services as component };
