import { S as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./_ssr/shell-DfLwz9bX.mjs";
import { n as Route, o as useSite } from "./_ssr/router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-nPTt_ZYj.js
var import_jsx_runtime = require_jsx_runtime();
function ServicePage() {
	const { slug } = Route.useParams();
	const { state } = useSite();
	const svc = state.services.find((s) => s.slug === slug && s.published);
	if (!svc) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Services",
		title: "Not published"
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Service",
		title: svc.name,
		body: svc.summary
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "container-page grid gap-10 py-12 md:grid-cols-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-lg md:col-span-2",
			children: svc.description
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "rounded-2xl bg-forest p-6 text-cream",
			children: [svc.outcomes.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "border-b border-white/15 py-3 last:border-0",
				children: o
			}, o)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/contact",
				className: "mt-4 inline-block rounded-full bg-cream px-4 py-2 text-sm text-forest",
				children: "Talk about this"
			})]
		})]
	})] });
}
export { ServicePage as component };
