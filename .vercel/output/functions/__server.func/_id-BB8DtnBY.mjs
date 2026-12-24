import { S as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./_ssr/shell-DfLwz9bX.mjs";
import { t as inr } from "./_ssr/utils-ptdQefJE.mjs";
import { i as Route$4, o as useSite } from "./_ssr/router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_id-BB8DtnBY.js
var import_jsx_runtime = require_jsx_runtime();
function OrderPage() {
	const { id } = Route$4.useParams();
	const { state } = useSite();
	const order = state.orders.find((o) => o.id === id);
	if (!order) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Order",
		title: "Order not on this browser",
		body: "Orders are stored with the site content on this device."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Order recorded",
		title: order.id,
		body: `${order.name} · ${order.email}`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-page max-w-xl py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line",
				children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex justify-between py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						item.name,
						" × ",
						item.qty
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: inr(item.price * item.qty) })]
				}, item.productId))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-display text-3xl",
				children: inr(order.total)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"Status: ",
					order.status,
					order.coupon ? ` · coupon ${order.coupon}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/products",
				className: "mt-6 inline-block text-brass",
				children: "Back to products"
			})
		]
	})] });
}
export { OrderPage as component };
