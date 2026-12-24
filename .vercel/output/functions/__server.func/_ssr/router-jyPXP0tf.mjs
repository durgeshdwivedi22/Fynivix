import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, _ as createFileRoute, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, qt as require_react, u as Scripts, v as createRootRoute, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-jyPXP0tf.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var SEED = {
	settings: {
		company: "Northline",
		logoMark: "NL",
		tagline: "Intelligent software for companies that need it to last.",
		email: "hello@example.com",
		phone: "Add phone in the content desk",
		address: "Add offices in the content desk",
		heroKicker: "Innovation  /  Engineering  /  Intelligence",
		heroTitle: "We engineer what's next.",
		heroBody: "We help ambitious businesses turn ideas into intelligent digital products. From custom software and AI applications to cloud platforms, we build technology that moves the work forward.",
		ctaLabel: "Get started",
		stats: [
			{
				value: "—",
				label: "Projects delivered"
			},
			{
				value: "—",
				label: "Clients served"
			},
			{
				value: "—",
				label: "Years of experience"
			},
			{
				value: "—",
				label: "Countries reached"
			}
		]
	},
	services: [
		{
			id: "s1",
			slug: "website-development",
			name: "Website development",
			summary: "Marketing sites and product sites with a CMS your team can run.",
			description: "We design and build corporate websites that stay editable after launch: navigation, pages, proof, and SEO live in one content desk.",
			outcomes: [
				"Editorial design system",
				"CMS-managed pages",
				"Performance and SEO baseline"
			],
			published: true
		},
		{
			id: "s2",
			slug: "custom-software",
			name: "Custom software",
			summary: "Internal tools and customer platforms shaped around how you operate.",
			description: "From workflow systems to customer portals, we model the domain first, then ship an API and a calm interface your teams will actually use.",
			outcomes: [
				"Domain model",
				"Role-based access",
				"Integration plan"
			],
			published: true
		},
		{
			id: "s3",
			slug: "ai-products",
			name: "AI product development",
			summary: "Assistants, retrieval, and automation tied to a real workflow.",
			description: "We build AI features with evaluation, human review, and clear cost ceilings — not a chatbot bolted onto a brochure.",
			outcomes: [
				"Use-case brief",
				"Eval set",
				"Human-in-the-loop UI"
			],
			published: true
		},
		{
			id: "s4",
			slug: "ai-automation",
			name: "AI automation",
			summary: "Replace repetitive operations with reviewed, auditable flows.",
			description: "Document intake, ticket routing, and reporting pipelines that write an audit trail and hand exceptions back to people.",
			outcomes: [
				"Process map",
				"Exception queue",
				"Monthly ops review"
			],
			published: true
		},
		{
			id: "s5",
			slug: "saas",
			name: "SaaS products",
			summary: "Multi-tenant products with billing, onboarding, and admin.",
			description: "We take a product from first paying account to a platform your own team can extend.",
			outcomes: [
				"Tenant model",
				"Billing hooks",
				"Admin console"
			],
			published: true
		},
		{
			id: "s6",
			slug: "ecommerce",
			name: "E-commerce solutions",
			summary: "Catalogues, checkout, and order desks for digital and physical goods.",
			description: "Product data, coupons, and payments stay verified before an order is marked paid.",
			outcomes: [
				"Catalogue",
				"Checkout",
				"Order operations"
			],
			published: true
		}
	],
	products: [
		{
			id: "p1",
			slug: "atlas-cms",
			name: "Atlas CMS",
			category: "Platform",
			summary: "A content desk for corporate sites that marketing can run without a release.",
			description: "Pages, navigation, media, and SEO fields with roles for editors and publishers.",
			price: 189e3,
			features: [
				"Draft and publish",
				"Navigation editor",
				"SEO fields",
				"Media library"
			],
			published: true
		},
		{
			id: "p2",
			slug: "ledger-checkout",
			name: "Ledger Checkout",
			category: "Commerce",
			summary: "Digital product checkout with coupons, orders, and payment checks.",
			description: "Cart, coupons, and order history. Payment is confirmed before an order is marked paid.",
			price: 249e3,
			features: [
				"Cart and coupons",
				"Order ledger",
				"Razorpay and Stripe hooks",
				"Customer accounts"
			],
			published: true
		},
		{
			id: "p3",
			slug: "signal-desk",
			name: "Signal Desk",
			category: "AI",
			summary: "Intake automation that classifies inquiries and drafts a first response.",
			description: "Quote requests land in one queue. Signal Desk tags intent and keeps a human on the send button.",
			price: 129e3,
			features: [
				"Inquiry queue",
				"Intent tags",
				"Draft replies",
				"Audit log"
			],
			published: true
		},
		{
			id: "p4",
			slug: "northline-portal",
			name: "Northline Portal",
			category: "Enterprise",
			summary: "A client portal template for project status, files, and approvals.",
			description: "Give enterprise clients one place for milestones, documents, and sign-off.",
			price: 32e4,
			features: [
				"Milestones",
				"File rooms",
				"Approvals",
				"Role matrix"
			],
			published: true
		}
	],
	projects: [
		{
			id: "c1",
			slug: "harbour-freight",
			client: "Harbour Freight",
			title: "Operations console for regional logistics",
			sector: "Logistics",
			summary: "Replaced a spreadsheet dispatch desk with live load status and exception alerts.",
			result: "Dispatch time down 31% in the first quarter."
		},
		{
			id: "c2",
			slug: "meridian-bank",
			client: "Meridian Mutual",
			title: "Advisor site and product shelf",
			sector: "Financial services",
			summary: "A regulated marketing site with a catalogue editors can publish the same day.",
			result: "Campaign pages live in hours, not sprints."
		},
		{
			id: "c3",
			slug: "kiln-health",
			client: "Kiln Health",
			title: "Patient intake automation",
			sector: "Healthcare",
			summary: "Forms, document checks, and a review queue before anything reaches a clinician.",
			result: "Front-desk rework cut by half."
		}
	],
	posts: [
		{
			id: "b1",
			slug: "cms-that-marketing-trusts",
			title: "A CMS marketing will actually use",
			excerpt: "If editors need a developer to change a headline, the site is not finished.",
			category: "Practice",
			date: "12 Nov 2026",
			body: "The test of a corporate site is the Tuesday after launch. Can someone who does not write code change the hero, swap a logo, and unpublish a product? If the answer is a pull request, you built a brochure, not a system. Published content is stored with the site and rendered on request, so a save is a publish."
		},
		{
			id: "b2",
			slug: "payments-you-can-reconcile",
			title: "Payments you can reconcile",
			excerpt: "Checkout is not done until the gateway signature is checked before the order is paid.",
			category: "Commerce",
			date: "28 Oct 2026",
			body: "A green button in the browser is not a payment. Orders should move to paid only after the gateway confirms the amount, currency, and order id. Coupons are applied before that check, never after."
		},
		{
			id: "b3",
			slug: "ai-with-an-exception-queue",
			title: "AI with an exception queue",
			excerpt: "Automation that cannot hand a case back to a person will fail in the first unusual week.",
			category: "AI",
			date: "4 Oct 2026",
			body: "Most automation projects stall because the happy path was the only path. We design the exception queue first: what a human sees, what they can edit, and what gets written to the audit log."
		}
	],
	inquiries: [],
	orders: [],
	steps: [
		{
			id: "d1",
			order: 1,
			title: "Discover",
			body: "We understand your business, users, objectives and challenges before defining the right solution.",
			icon: "Search",
			enabled: true
		},
		{
			id: "d2",
			order: 2,
			title: "Strategize",
			body: "We develop the technical architecture, project roadmap, technology stack and implementation strategy.",
			icon: "Map",
			enabled: true
		},
		{
			id: "d3",
			order: 3,
			title: "Design",
			body: "We transform ideas into intuitive interfaces, prototypes and meaningful user experiences.",
			icon: "PenTool",
			enabled: true
		},
		{
			id: "d4",
			order: 4,
			title: "Develop",
			body: "Our engineers build scalable, secure and high-performance digital products using modern technologies.",
			icon: "Code",
			enabled: true
		},
		{
			id: "d5",
			order: 5,
			title: "Test",
			body: "We perform functional testing, performance optimization, security checks and quality assurance.",
			icon: "ShieldCheck",
			enabled: true
		},
		{
			id: "d6",
			order: 6,
			title: "Deploy",
			body: "We launch your application, configure infrastructure and ensure a smooth production release.",
			icon: "Rocket",
			enabled: true
		},
		{
			id: "d7",
			order: 7,
			title: "Support",
			body: "We continuously monitor, maintain, improve and scale your digital solution.",
			icon: "LifeBuoy",
			enabled: true
		}
	],
	technologies: [
		{
			id: "t1",
			category: "Frontend",
			name: "React",
			mark: "Re",
			body: "Interface library for product surfaces that stay maintainable.",
			enabled: true
		},
		{
			id: "t2",
			category: "Frontend",
			name: "Next.js",
			mark: "Nx",
			body: "React framework for routed product sites and server rendering.",
			enabled: true
		},
		{
			id: "t3",
			category: "Frontend",
			name: "Vue.js",
			mark: "Vu",
			body: "Progressive framework for focused application interfaces.",
			enabled: true
		},
		{
			id: "t4",
			category: "Frontend",
			name: "TypeScript",
			mark: "Ts",
			body: "Typed JavaScript for larger codebases.",
			enabled: true
		},
		{
			id: "t5",
			category: "Frontend",
			name: "Tailwind CSS",
			mark: "Tw",
			body: "Utility styling kept to a small design token set.",
			enabled: true
		},
		{
			id: "t6",
			category: "Backend",
			name: "Python",
			mark: "Py",
			body: "Primary language for APIs, automation, and data work.",
			enabled: true
		},
		{
			id: "t7",
			category: "Backend",
			name: "FastAPI",
			mark: "Fa",
			body: "Typed HTTP APIs with automatic schema docs.",
			enabled: true
		},
		{
			id: "t8",
			category: "Backend",
			name: "Node.js",
			mark: "No",
			body: "JavaScript runtime for services beside the web app.",
			enabled: true
		},
		{
			id: "t9",
			category: "Database",
			name: "PostgreSQL",
			mark: "Pg",
			body: "System of record for content, orders, and accounts.",
			enabled: true
		},
		{
			id: "t10",
			category: "Database",
			name: "Redis",
			mark: "Rd",
			body: "Cache and short-lived coordination, not the ledger.",
			enabled: true
		},
		{
			id: "t11",
			category: "AI",
			name: "Language models",
			mark: "AI",
			body: "Model calls behind review, limits, and an audit trail.",
			enabled: true
		},
		{
			id: "t12",
			category: "AI",
			name: "Retrieval",
			mark: "Rg",
			body: "Answers grounded in your documents, not only the prompt.",
			enabled: true
		},
		{
			id: "t13",
			category: "Cloud",
			name: "Containers",
			mark: "Dk",
			body: "Packaging so staging and production match.",
			enabled: true
		},
		{
			id: "t14",
			category: "Cloud",
			name: "CI",
			mark: "Gh",
			body: "Build and test on every change before release.",
			enabled: true
		},
		{
			id: "t15",
			category: "Mobile",
			name: "React Native",
			mark: "Rn",
			body: "Shared product UI for iOS and Android when it fits.",
			enabled: true
		},
		{
			id: "t16",
			category: "Tools",
			name: "Figma",
			mark: "Fg",
			body: "Interface design and prototypes before engineering.",
			enabled: true
		},
		{
			id: "t17",
			category: "Tools",
			name: "Git",
			mark: "Gt",
			body: "History of the product, not a shared folder.",
			enabled: true
		}
	]
};
var KEY = "northline-site-v3";
function loadState() {
	if (typeof window === "undefined") return SEED;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return SEED;
		const parsed = JSON.parse(raw);
		return {
			...SEED,
			...parsed,
			settings: {
				...SEED.settings,
				...parsed.settings
			}
		};
	} catch {
		return SEED;
	}
}
function saveState(state) {
	localStorage.setItem(KEY, JSON.stringify(state));
	window.dispatchEvent(new Event("fynivix-site"));
}
var Ctx = (0, import_react.createContext)(null);
function SiteProvider({ children }) {
	const [state, setState] = (0, import_react.useState)(loadState);
	const [cart, setCart] = (0, import_react.useState)([]);
	const [admin, setAdmin] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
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
	const commit = (0, import_react.useCallback)((next) => {
		setState(next);
		saveState(next);
	}, []);
	const value = (0, import_react.useMemo)(() => {
		const persistCart = (lines) => {
			setCart(lines);
			localStorage.setItem("fynivix-cart", JSON.stringify(lines));
		};
		return {
			state,
			cart,
			admin,
			updateSettings: (patch) => commit({
				...state,
				settings: {
					...state.settings,
					...patch
				}
			}),
			upsertProduct: (p) => {
				const exists = state.products.some((x) => x.id === p.id);
				commit({
					...state,
					products: exists ? state.products.map((x) => x.id === p.id ? p : x) : [p, ...state.products]
				});
			},
			removeProduct: (id) => commit({
				...state,
				products: state.products.filter((p) => p.id !== id)
			}),
			upsertService: (s) => {
				const exists = state.services.some((x) => x.id === s.id);
				commit({
					...state,
					services: exists ? state.services.map((x) => x.id === s.id ? s : x) : [s, ...state.services]
				});
			},
			upsertStep: (step) => {
				const exists = state.steps.some((x) => x.id === step.id);
				commit({
					...state,
					steps: exists ? state.steps.map((x) => x.id === step.id ? step : x) : [...state.steps, step]
				});
			},
			upsertTech: (tech) => {
				const exists = state.technologies.some((x) => x.id === tech.id);
				commit({
					...state,
					technologies: exists ? state.technologies.map((x) => x.id === tech.id ? tech : x) : [tech, ...state.technologies]
				});
			},
			addInquiry: (i) => commit({
				...state,
				inquiries: [{
					...i,
					id: crypto.randomUUID(),
					createdAt: (/* @__PURE__ */ new Date()).toISOString()
				}, ...state.inquiries]
			}),
			addOrder: (o) => {
				const id = `FY-${Math.floor(1e4 + Math.random() * 89999)}`;
				commit({
					...state,
					orders: [{
						...o,
						id,
						status: o.status ?? "recorded",
						createdAt: (/* @__PURE__ */ new Date()).toISOString()
					}, ...state.orders]
				});
				return id;
			},
			addToCart: (productId) => {
				const found = cart.find((l) => l.productId === productId);
				persistCart(found ? cart.map((l) => l.productId === productId ? {
					...l,
					qty: l.qty + 1
				} : l) : [...cart, {
					productId,
					qty: 1
				}]);
			},
			setQty: (productId, qty) => persistCart(qty <= 0 ? cart.filter((l) => l.productId !== productId) : cart.map((l) => l.productId === productId ? {
				...l,
				qty
			} : l)),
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
			}
		};
	}, [
		state,
		cart,
		admin,
		commit
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function useSite() {
	const ctx = (0, import_react.useContext)(Ctx);
	if (!ctx) throw new Error("useSite outside provider");
	return ctx;
}
var styles_default = "/assets/styles-DtcCKUCm.css";
var Route$13 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Fynivix — Product engineering" },
			{
				name: "description",
				content: "Websites, custom software, AI products, and commerce platforms."
			},
			{
				name: "theme-color",
				content: "#1c2b26"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$12 = () => import("./routes-CQZeIloo.mjs");
var Route$12 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./about-ClvLt1PI.mjs");
var Route$11 = createFileRoute("/about")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./admin-DR9vBPYy.mjs");
var Route$10 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./cart-bCwy8HwX.mjs");
var Route$9 = createFileRoute("/cart")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./contact-Bev1J79n.mjs");
var Route$8 = createFileRoute("/contact")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./work--06PEbWt.mjs");
var Route$7 = createFileRoute("/work")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./insights-DdATdt5x.mjs");
var Route$6 = createFileRoute("/insights/")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("../_slug-B9M1puyF.mjs");
var Route$5 = createFileRoute("/insights/$slug")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("../_id-BB8DtnBY.mjs");
var Route$4 = createFileRoute("/orders/$id")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./products-DSS-Vz7s.mjs");
var Route$3 = createFileRoute("/products/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("../_slug-BxvQYDNh.mjs");
var Route$2 = createFileRoute("/products/$slug")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./services-Bca1REFT.mjs");
var Route$1 = createFileRoute("/services/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_slug-nPTt_ZYj.mjs");
var Route = createFileRoute("/services/$slug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$12.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$13
});
var AboutRoute = Route$11.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$13
});
var AdminRoute = Route$10.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$13
});
var CartRoute = Route$9.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$13
});
var ContactRoute = Route$8.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$13
});
var WorkRoute = Route$7.update({
	id: "/work",
	path: "/work",
	getParentRoute: () => Route$13
});
var InsightsIndexRoute = Route$6.update({
	id: "/insights/",
	path: "/insights/",
	getParentRoute: () => Route$13
});
var InsightsSlugRoute = Route$5.update({
	id: "/insights/$slug",
	path: "/insights/$slug",
	getParentRoute: () => Route$13
});
var OrdersIdRoute = Route$4.update({
	id: "/orders/$id",
	path: "/orders/$id",
	getParentRoute: () => Route$13
});
var ProductsIndexRoute = Route$3.update({
	id: "/products/",
	path: "/products/",
	getParentRoute: () => Route$13
});
var ProductsSlugRoute = Route$2.update({
	id: "/products/$slug",
	path: "/products/$slug",
	getParentRoute: () => Route$13
});
var ServicesIndexRoute = Route$1.update({
	id: "/services/",
	path: "/services/",
	getParentRoute: () => Route$13
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AdminRoute,
	CartRoute,
	ContactRoute,
	WorkRoute,
	InsightsSlugRoute,
	OrdersIdRoute,
	ProductsSlugRoute,
	ServicesSlugRoute: Route.update({
		id: "/services/$slug",
		path: "/services/$slug",
		getParentRoute: () => Route$13
	}),
	InsightsIndexRoute,
	ProductsIndexRoute,
	ServicesIndexRoute
};
var routeTree = Route$13._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { Route$5 as a, Route$4 as i, Route as n, useSite as o, Route$2 as r, router_exports as t };
