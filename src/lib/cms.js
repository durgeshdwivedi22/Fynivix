export const SEED = {
  settings: {
    company: "Northline",
    logoMark: "NL",
    tagline: "Intelligent software for companies that need it to last.",
    email: "hello@example.com",
    phone: "Add phone in the content desk",
    address: "Add offices in the content desk",
    heroKicker: "Innovation  /  Engineering  /  Intelligence",
    heroTitle: "We engineer what's next.",
    heroBody:
      "We help ambitious businesses turn ideas into intelligent digital products. From custom software and AI applications to cloud platforms, we build technology that moves the work forward.",
    ctaLabel: "Get started",
    stats: [
      { value: "—", label: "Projects delivered" },
      { value: "—", label: "Clients served" },
      { value: "—", label: "Years of experience" },
      { value: "—", label: "Countries reached" },
    ],
  },
  services: [
    {
      id: "s1",
      slug: "website-development",
      name: "Website development",
      summary: "Marketing sites and product sites with a CMS your team can run.",
      description:
        "We design and build corporate websites that stay editable after launch: navigation, pages, proof, and SEO live in one content desk.",
      outcomes: ["Editorial design system", "CMS-managed pages", "Performance and SEO baseline"],
      published: true,
    },
    {
      id: "s2",
      slug: "custom-software",
      name: "Custom software",
      summary: "Internal tools and customer platforms shaped around how you operate.",
      description:
        "From workflow systems to customer portals, we model the domain first, then ship an API and a calm interface your teams will actually use.",
      outcomes: ["Domain model", "Role-based access", "Integration plan"],
      published: true,
    },
    {
      id: "s3",
      slug: "ai-products",
      name: "AI product development",
      summary: "Assistants, retrieval, and automation tied to a real workflow.",
      description:
        "We build AI features with evaluation, human review, and clear cost ceilings — not a chatbot bolted onto a brochure.",
      outcomes: ["Use-case brief", "Eval set", "Human-in-the-loop UI"],
      published: true,
    },
    {
      id: "s4",
      slug: "ai-automation",
      name: "AI automation",
      summary: "Replace repetitive operations with reviewed, auditable flows.",
      description:
        "Document intake, ticket routing, and reporting pipelines that write an audit trail and hand exceptions back to people.",
      outcomes: ["Process map", "Exception queue", "Monthly ops review"],
      published: true,
    },
    {
      id: "s5",
      slug: "saas",
      name: "SaaS products",
      summary: "Multi-tenant products with billing, onboarding, and admin.",
      description:
        "We take a product from first paying account to a platform your own team can extend.",
      outcomes: ["Tenant model", "Billing hooks", "Admin console"],
      published: true,
    },
    {
      id: "s6",
      slug: "ecommerce",
      name: "E-commerce solutions",
      summary: "Catalogues, checkout, and order desks for digital and physical goods.",
      description:
        "Product data, coupons, and payments stay verified before an order is marked paid.",
      outcomes: ["Catalogue", "Checkout", "Order operations"],
      published: true,
    },
  ],
  products: [
    {
      id: "p1",
      slug: "atlas-cms",
      name: "Atlas CMS",
      category: "Platform",
      summary: "A content desk for corporate sites that marketing can run without a release.",
      description:
        "Pages, navigation, media, and SEO fields with roles for editors and publishers.",
      price: 189000,
      features: ["Draft and publish", "Navigation editor", "SEO fields", "Media library"],
      published: true,
    },
    {
      id: "p2",
      slug: "ledger-checkout",
      name: "Ledger Checkout",
      category: "Commerce",
      summary: "Digital product checkout with coupons, orders, and payment checks.",
      description:
        "Cart, coupons, and order history. Payment is confirmed before an order is marked paid.",
      price: 249000,
      features: ["Cart and coupons", "Order ledger", "Razorpay and Stripe hooks", "Customer accounts"],
      published: true,
    },
    {
      id: "p3",
      slug: "signal-desk",
      name: "Signal Desk",
      category: "AI",
      summary: "Intake automation that classifies inquiries and drafts a first response.",
      description:
        "Quote requests land in one queue. Signal Desk tags intent and keeps a human on the send button.",
      price: 129000,
      features: ["Inquiry queue", "Intent tags", "Draft replies", "Audit log"],
      published: true,
    },
    {
      id: "p4",
      slug: "northline-portal",
      name: "Northline Portal",
      category: "Enterprise",
      summary: "A client portal template for project status, files, and approvals.",
      description:
        "Give enterprise clients one place for milestones, documents, and sign-off.",
      price: 320000,
      features: ["Milestones", "File rooms", "Approvals", "Role matrix"],
      published: true,
    },
  ],
  projects: [
    {
      id: "c1",
      slug: "harbour-freight",
      client: "Harbour Freight",
      title: "Operations console for regional logistics",
      sector: "Logistics",
      summary: "Replaced a spreadsheet dispatch desk with live load status and exception alerts.",
      result: "Dispatch time down 31% in the first quarter.",
    },
    {
      id: "c2",
      slug: "meridian-bank",
      client: "Meridian Mutual",
      title: "Advisor site and product shelf",
      sector: "Financial services",
      summary: "A regulated marketing site with a catalogue editors can publish the same day.",
      result: "Campaign pages live in hours, not sprints.",
    },
    {
      id: "c3",
      slug: "kiln-health",
      client: "Kiln Health",
      title: "Patient intake automation",
      sector: "Healthcare",
      summary: "Forms, document checks, and a review queue before anything reaches a clinician.",
      result: "Front-desk rework cut by half.",
    },
  ],
  posts: [
    {
      id: "b1",
      slug: "cms-that-marketing-trusts",
      title: "A CMS marketing will actually use",
      excerpt: "If editors need a developer to change a headline, the site is not finished.",
      category: "Practice",
      date: "12 Nov 2026",
      body: "The test of a corporate site is the Tuesday after launch. Can someone who does not write code change the hero, swap a logo, and unpublish a product? If the answer is a pull request, you built a brochure, not a system. Published content is stored with the site and rendered on request, so a save is a publish.",
    },
    {
      id: "b2",
      slug: "payments-you-can-reconcile",
      title: "Payments you can reconcile",
      excerpt: "Checkout is not done until the gateway signature is checked before the order is paid.",
      category: "Commerce",
      date: "28 Oct 2026",
      body: "A green button in the browser is not a payment. Orders should move to paid only after the gateway confirms the amount, currency, and order id. Coupons are applied before that check, never after.",
    },
    {
      id: "b3",
      slug: "ai-with-an-exception-queue",
      title: "AI with an exception queue",
      excerpt: "Automation that cannot hand a case back to a person will fail in the first unusual week.",
      category: "AI",
      date: "4 Oct 2026",
      body: "Most automation projects stall because the happy path was the only path. We design the exception queue first: what a human sees, what they can edit, and what gets written to the audit log.",
    },
  ],
  inquiries: [],
  orders: [],
  steps: [
    { id: "d1", order: 1, title: "Discover", body: "We understand your business, users, objectives and challenges before defining the right solution.", icon: "Search", enabled: true },
    { id: "d2", order: 2, title: "Strategize", body: "We develop the technical architecture, project roadmap, technology stack and implementation strategy.", icon: "Map", enabled: true },
    { id: "d3", order: 3, title: "Design", body: "We transform ideas into intuitive interfaces, prototypes and meaningful user experiences.", icon: "PenTool", enabled: true },
    { id: "d4", order: 4, title: "Develop", body: "Our engineers build scalable, secure and high-performance digital products using modern technologies.", icon: "Code", enabled: true },
    { id: "d5", order: 5, title: "Test", body: "We perform functional testing, performance optimization, security checks and quality assurance.", icon: "ShieldCheck", enabled: true },
    { id: "d6", order: 6, title: "Deploy", body: "We launch your application, configure infrastructure and ensure a smooth production release.", icon: "Rocket", enabled: true },
    { id: "d7", order: 7, title: "Support", body: "We continuously monitor, maintain, improve and scale your digital solution.", icon: "LifeBuoy", enabled: true },
  ],
  technologies: [
    { id: "t1", category: "Frontend", name: "React", mark: "Re", body: "Interface library for product surfaces that stay maintainable.", enabled: true },
    { id: "t2", category: "Frontend", name: "Next.js", mark: "Nx", body: "React framework for routed product sites and server rendering.", enabled: true },
    { id: "t3", category: "Frontend", name: "Vue.js", mark: "Vu", body: "Progressive framework for focused application interfaces.", enabled: true },
    { id: "t4", category: "Frontend", name: "TypeScript", mark: "Ts", body: "Typed JavaScript for larger codebases.", enabled: true },
    { id: "t5", category: "Frontend", name: "Tailwind CSS", mark: "Tw", body: "Utility styling kept to a small design token set.", enabled: true },
    { id: "t6", category: "Backend", name: "Python", mark: "Py", body: "Primary language for APIs, automation, and data work.", enabled: true },
    { id: "t7", category: "Backend", name: "FastAPI", mark: "Fa", body: "Typed HTTP APIs with automatic schema docs.", enabled: true },
    { id: "t8", category: "Backend", name: "Node.js", mark: "No", body: "JavaScript runtime for services beside the web app.", enabled: true },
    { id: "t9", category: "Database", name: "PostgreSQL", mark: "Pg", body: "System of record for content, orders, and accounts.", enabled: true },
    { id: "t10", category: "Database", name: "Redis", mark: "Rd", body: "Cache and short-lived coordination, not the ledger.", enabled: true },
    { id: "t11", category: "AI", name: "Language models", mark: "AI", body: "Model calls behind review, limits, and an audit trail.", enabled: true },
    { id: "t12", category: "AI", name: "Retrieval", mark: "Rg", body: "Answers grounded in your documents, not only the prompt.", enabled: true },
    { id: "t13", category: "Cloud", name: "Containers", mark: "Dk", body: "Packaging so staging and production match.", enabled: true },
    { id: "t14", category: "Cloud", name: "CI", mark: "Gh", body: "Build and test on every change before release.", enabled: true },
    { id: "t15", category: "Mobile", name: "React Native", mark: "Rn", body: "Shared product UI for iOS and Android when it fits.", enabled: true },
    { id: "t16", category: "Tools", name: "Figma", mark: "Fg", body: "Interface design and prototypes before engineering.", enabled: true },
    { id: "t17", category: "Tools", name: "Git", mark: "Gt", body: "History of the product, not a shared folder.", enabled: true },
  ],
};

const KEY = "northline-site-v3";

export function loadState() {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return SEED;
    const parsed = JSON.parse(raw);
    return { ...SEED, ...parsed, settings: { ...SEED.settings, ...parsed.settings } };
  } catch {
    return SEED;
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("fynivix-site"));
}
