import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, b as useNavigate, qt as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as PageHead } from "./shell-DfLwz9bX.mjs";
import { t as inr } from "./utils-ptdQefJE.mjs";
import { o as useSite } from "./router-jyPXP0tf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/cart-bCwy8HwX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COUPONS = {
	STUDIO10: .1,
	LAUNCH: .15
};
function CartPage() {
	const { state, cart, setQty, clearCart, addOrder } = useSite();
	const navigate = useNavigate();
	const [code, setCode] = (0, import_react.useState)("");
	const [applied, setApplied] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const lines = cart.map((l) => ({
		...l,
		product: state.products.find((p) => p.id === l.productId)
	})).filter((l) => l.product);
	const sub = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
	const rate = COUPONS[applied] || 0;
	const total = Math.round(sub * (1 - rate));
	function checkout(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const name = String(data.get("name") || "").trim();
		const email = String(data.get("email") || "").trim();
		if (!name || !email || !lines.length) return;
		const id = addOrder({
			name,
			email,
			coupon: applied || null,
			total,
			items: lines.map((l) => ({
				productId: l.product.id,
				name: l.product.name,
				qty: l.qty,
				price: l.product.price
			})),
			status: "recorded"
		});
		clearCart();
		navigate({
			to: "/orders/$id",
			params: { id }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
		kicker: "Cart",
		title: "Licence checkout",
		body: "This records the order in the content desk. Live card capture needs your Razorpay or Stripe keys."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-page grid gap-10 py-12 lg:grid-cols-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-3",
			children: [lines.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted",
				children: ["Cart is empty. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/products",
					className: "text-brass",
					children: "Browse products"
				})]
			}), lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-4 border-b border-line py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-lg",
					children: l.product.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: inr(l.product.price)
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "size-11 rounded-full border border-line",
							onClick: () => setQty(l.productId, l.qty - 1),
							children: "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l.qty }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "size-11 rounded-full border border-line",
							onClick: () => setQty(l.productId, l.qty + 1),
							children: "+"
						})
					]
				})]
			}, l.productId))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: checkout,
			className: "h-fit rounded-2xl bg-paper p-6 lg:col-span-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: ["Subtotal ", inr(sub)]
				}),
				rate > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-brass",
					children: [
						applied,
						" · ",
						Math.round(rate * 100),
						"% off"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-3xl",
					children: inr(total)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: code,
						onChange: (e) => setCode(e.target.value),
						placeholder: "Coupon",
						className: "h-11 flex-1 rounded-xl border border-line px-3"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-xl border border-line px-3 text-sm",
						onClick: () => {
							const key = code.trim().toUpperCase();
							if (!COUPONS[key]) {
								setError("Unknown coupon. Try STUDIO10.");
								setApplied("");
								return;
							}
							setError("");
							setApplied(key);
						},
						children: "Apply"
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-brass",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "name",
					required: true,
					placeholder: "Name",
					className: "mt-4 h-11 w-full rounded-xl border border-line px-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "email",
					type: "email",
					required: true,
					placeholder: "Email",
					className: "mt-2 h-11 w-full rounded-xl border border-line px-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					disabled: !lines.length,
					className: "mt-4 h-12 w-full rounded-full bg-brass text-paper disabled:opacity-40",
					children: "Place order"
				})
			]
		})]
	})] });
}
export { CartPage as component };
