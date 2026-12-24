import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHead, Shell } from "@/components/shell.jsx";
import { inr } from "@/lib/utils.js";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/cart")({ component: CartPage });

const COUPONS = { STUDIO10: 0.1, LAUNCH: 0.15 };

function CartPage() {
  const { state, cart, setQty, clearCart, addOrder } = useSite();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  const [error, setError] = useState("");
  const lines = cart
    .map((l) => ({ ...l, product: state.products.find((p) => p.id === l.productId) }))
    .filter((l) => l.product);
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
        price: l.product.price,
      })),
      status: "recorded",
    });
    clearCart();
    navigate({ to: "/orders/$id", params: { id } });
  }

  return (
    <Shell>
      <PageHead kicker="Cart" title="Licence checkout" body="This records the order in the content desk. Live card capture needs your Razorpay or Stripe keys." />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {lines.length === 0 && (
            <p className="text-muted">
              Cart is empty. <Link to="/products" className="text-brass">Browse products</Link>
            </p>
          )}
          {lines.map((l) => (
            <div key={l.productId} className="flex items-center justify-between gap-4 border-b border-line py-4">
              <div>
                <p className="text-lg">{l.product.name}</p>
                <p className="text-sm text-muted">{inr(l.product.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="size-11 rounded-full border border-line" onClick={() => setQty(l.productId, l.qty - 1)}>-</button>
                <span>{l.qty}</span>
                <button className="size-11 rounded-full border border-line" onClick={() => setQty(l.productId, l.qty + 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={checkout} className="h-fit rounded-2xl bg-paper p-6 lg:col-span-2">
          <p className="text-sm text-muted">Subtotal {inr(sub)}</p>
          {rate > 0 && <p className="text-sm text-brass">{applied} · {Math.round(rate * 100)}% off</p>}
          <p className="mt-1 font-display text-3xl">{inr(total)}</p>
          <div className="mt-4 flex gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon" className="h-11 flex-1 rounded-xl border border-line px-3" />
            <button
              type="button"
              className="rounded-xl border border-line px-3 text-sm"
              onClick={() => {
                const key = code.trim().toUpperCase();
                if (!COUPONS[key]) {
                  setError("Unknown coupon. Try STUDIO10.");
                  setApplied("");
                  return;
                }
                setError("");
                setApplied(key);
              }}
            >
              Apply
            </button>
          </div>
          {error && <p className="mt-2 text-sm text-brass">{error}</p>}
          <input name="name" required placeholder="Name" className="mt-4 h-11 w-full rounded-xl border border-line px-3" />
          <input name="email" type="email" required placeholder="Email" className="mt-2 h-11 w-full rounded-xl border border-line px-3" />
          <button disabled={!lines.length} className="mt-4 h-12 w-full rounded-full bg-brass text-paper disabled:opacity-40">
            Place order
          </button>
        </form>
      </div>
    </Shell>
  );
}
