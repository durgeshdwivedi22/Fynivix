import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, qt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-Bev1J79n.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Contact() {
	const { state, addInquiry } = useSite();
	const [done, setDone] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("quote");
	function onSubmit(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const name = String(data.get("name") || "").trim();
		const email = String(data.get("email") || "").trim();
		const company = String(data.get("company") || "").trim();
		const message = String(data.get("message") || "").trim();
		if (!name || !email || !message) return;
		addInquiry({
			name,
			email,
			company,
			message,
			kind
		});
		setDone(kind === "quote" ? "Quote request received." : "Message received.");
		e.currentTarget.reset();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Contact",
		title: "Tell us what needs to exist.",
		body: `${state.settings.email} · ${state.settings.phone}`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "container-page grid max-w-2xl gap-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2",
				children: [["quote", "Request a quote"], ["contact", "General note"]].map(([k, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setKind(k),
					className: `rounded-full px-4 py-2 text-sm ${kind === k ? "bg-ink text-bg" : "border border-line"}`,
					children: label
				}, k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				name: "name",
				required: true,
				placeholder: "Name",
				className: "h-12 rounded-xl border border-line bg-paper px-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				name: "email",
				type: "email",
				required: true,
				placeholder: "Work email",
				className: "h-12 rounded-xl border border-line bg-paper px-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				name: "company",
				placeholder: "Company",
				className: "h-12 rounded-xl border border-line bg-paper px-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				name: "message",
				required: true,
				rows: 5,
				placeholder: "What are you trying to ship?",
				className: "rounded-xl border border-line bg-paper px-4 py-3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "h-12 rounded-full bg-brass text-paper hover:bg-brass-deep",
				children: "Send"
			}),
			done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-forest",
				children: [done, " It is in the content desk."]
			})
		]
	})] });
}
export { Contact as component };
