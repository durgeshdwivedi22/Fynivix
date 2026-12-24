import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/work--06PEbWt.js
var import_jsx_runtime = require_jsx_runtime();
function Work() {
	const { state } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Work",
		title: "A short list, on purpose.",
		body: "We publish the engagements we can talk about. The pattern is the same: a system people still open a year later."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container-page divide-y divide-line py-6",
		children: state.projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "grid gap-3 py-8 md:grid-cols-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-brass md:col-span-3",
					children: [p.client, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-muted",
						children: p.sector
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl",
						children: p.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: p.summary
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm md:col-span-3",
					children: p.result
				})
			]
		}, p.id))
	})] });
}
export { Work as component };
