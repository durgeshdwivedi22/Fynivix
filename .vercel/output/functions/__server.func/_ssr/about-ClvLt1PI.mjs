import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/about-ClvLt1PI.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	const { state } = useSite();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			kicker: "About",
			title: `${state.settings.company} is a product studio, not a staffing bench.`,
			body: "Studios in Bengaluru, with delivery partners in London and Singapore. We take a small number of builds each quarter."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-page grid gap-8 py-14 md:grid-cols-3",
			children: [
				[
					"01",
					"Senior on the account",
					"The people in the proposal are the people in the stand-up."
				],
				[
					"02",
					"Content you can change",
					"Sites, catalogues, and proof stay editable after we leave."
				],
				[
					"03",
					"Production, not pilots",
					"We plan the exception path, the ledger, and the handover."
				]
			].map(([n, t, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-line bg-paper p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-brass",
						children: n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-2xl",
						children: t
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: b
					})
				]
			}, n))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-page pb-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/contact",
				className: "text-brass",
				children: "Write to the partners →"
			})
		})
	] });
}
export { About as component };
