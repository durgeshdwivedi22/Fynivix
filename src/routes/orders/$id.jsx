import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { inr } from "@/lib/utils.js";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/orders/$id")({ component: OrderPage });

function OrderPage() {
  const { id } = Route.useParams();
  const { state } = useSite();
  const order = state.orders.find((o) => o.id === id);
  if (!order) {
    return (
      <Shell>
        <PageHead kicker="Order" title="Order not on this browser" body="Orders are stored with the site content on this device." />
      </Shell>
    );
  }
  return (
    <Shell>
      <PageHead kicker="Order recorded" title={order.id} body={`${order.name} · ${order.email}`} />
      <div className="container-page max-w-xl py-12">
        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li key={item.productId} className="flex justify-between py-3">
              <span>{item.name} × {item.qty}</span>
              <span>{inr(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-display text-3xl">{inr(order.total)}</p>
        <p className="mt-2 text-sm text-muted">Status: {order.status}{order.coupon ? ` · coupon ${order.coupon}` : ""}</p>
        <Link to="/products" className="mt-6 inline-block text-brass">Back to products</Link>
      </div>
    </Shell>
  );
}
