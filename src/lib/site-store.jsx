import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loadState, saveState } from "./cms.js";

const Ctx = createContext(null);

export function SiteProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [cart, setCart] = useState([]);
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    setState(loadState());
    const c = localStorage.getItem("fynivix-cart");
    if (c) setCart(JSON.parse(c));
    setAdmin(sessionStorage.getItem("fynivix-admin") === "1");
    const on = () => setState(loadState());
    window.addEventListener("fynivix-site", on);
    window.addEventListener("storage", on);
    return () => {
      window.removeEventListener("fynivix-site", on);
      window.removeEventListener("storage", on);
    };
  }, []);

  const commit = useCallback((next) => {
    setState(next);
    saveState(next);
  }, []);

  const value = useMemo(() => {
    const persistCart = (lines) => {
      setCart(lines);
      localStorage.setItem("fynivix-cart", JSON.stringify(lines));
    };
    return {
      state,
      cart,
      admin,
      updateSettings: (patch) => commit({ ...state, settings: { ...state.settings, ...patch } }),
      upsertProduct: (p) => {
        const exists = state.products.some((x) => x.id === p.id);
        commit({
          ...state,
          products: exists ? state.products.map((x) => (x.id === p.id ? p : x)) : [p, ...state.products],
        });
      },
      removeProduct: (id) => commit({ ...state, products: state.products.filter((p) => p.id !== id) }),
      upsertService: (s) => {
        const exists = state.services.some((x) => x.id === s.id);
        commit({
          ...state,
          services: exists ? state.services.map((x) => (x.id === s.id ? s : x)) : [s, ...state.services],
        });
      },
      upsertStep: (step) => {
        const exists = state.steps.some((x) => x.id === step.id);
        commit({
          ...state,
          steps: exists ? state.steps.map((x) => (x.id === step.id ? step : x)) : [...state.steps, step],
        });
      },
      upsertTech: (tech) => {
        const exists = state.technologies.some((x) => x.id === tech.id);
        commit({
          ...state,
          technologies: exists ? state.technologies.map((x) => (x.id === tech.id ? tech : x)) : [tech, ...state.technologies],
        });
      },
      addInquiry: (i) =>
        commit({
          ...state,
          inquiries: [{ ...i, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...state.inquiries],
        }),
      addOrder: (o) => {
        const id = `FY-${Math.floor(10000 + Math.random() * 89999)}`;
        commit({
          ...state,
          orders: [
            { ...o, id, status: o.status ?? "recorded", createdAt: new Date().toISOString() },
            ...state.orders,
          ],
        });
        return id;
      },
      addToCart: (productId) => {
        const found = cart.find((l) => l.productId === productId);
        persistCart(
          found
            ? cart.map((l) => (l.productId === productId ? { ...l, qty: l.qty + 1 } : l))
            : [...cart, { productId, qty: 1 }],
        );
      },
      setQty: (productId, qty) =>
        persistCart(
          qty <= 0 ? cart.filter((l) => l.productId !== productId) : cart.map((l) => (l.productId === productId ? { ...l, qty } : l)),
        ),
      clearCart: () => persistCart([]),
      signInAdmin: (password) => {
        if (password.trim().toLowerCase() !== "fynivix") return false;
        sessionStorage.setItem("fynivix-admin", "1");
        setAdmin(true);
        return true;
      },
      signOutAdmin: () => {
        sessionStorage.removeItem("fynivix-admin");
        setAdmin(false);
      },
    };
  }, [state, cart, admin, commit]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSite outside provider");
  return ctx;
}
