export const services = [
  {
    slug: "web-development",
    index: "01",
    title: "Web Development",
    shortTitle: "Web Development",
    icon: "Globe",
    image: "/images/services/web-development.webp",
    imageAlt: "Modern software workspace displaying responsive web application code and layouts",
    metaTitle: "Web Development Services",
    metaDescription:
      "Fast, accessible, and SEO-ready web applications engineered with Next.js, React, and modern web standards for businesses and startups.",
    summary:
      "High-performance web applications, customer portals, and business platforms engineered for speed, accessibility, and maintainability.",
    introduction:
      "Your web platform is often the first operational touchpoint for customers and partners. CodeThadam engineers modern web applications using server-rendered architectures, clean component systems, and resilient APIs that stay fast as your business grows.",
    problemsAddressed: [
      "Slow, legacy websites that lose visitors and rank poorly in search engines",
      "Fragmented frontend codebases that make feature updates expensive",
      "Inconsistent mobile and desktop experiences across customer workflows",
      "Web portals that struggle to integrate with internal databases or third-party tools",
    ],
    capabilities: [
      "Server-rendered and static-first Next.js web applications",
      "Interactive client portals, dashboards, and internal operations tools",
      "Technical SEO architecture, structured data, and Core Web Vitals optimization",
      "Accessible, responsive UI built on reusable design systems",
    ],
    process: [
      { step: "01", title: "Discovery & Architecture", detail: "Define user journeys, data models, performance budgets, and integration boundaries." },
      { step: "02", title: "Interface & Component System", detail: "Design responsive layouts and build modular UI components." },
      { step: "03", title: "Full-Stack Engineering", detail: "Implement server logic, database queries, authentication, and third-party APIs." },
      { step: "04", title: "Verification & Launch", detail: "Audit accessibility, SEO metadata, Core Web Vitals, and production deployment." },
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js", "PostgreSQL", "REST & GraphQL"],
    relatedProjects: ["recruitment-job-portal", "events-management", "crosscurrencyfx"],
    faqs: [
      {
        q: "Do you build custom web applications or only marketing sites?",
        a: "Both. Our primary focus is functional web applications—such as portals, operational dashboards, and SaaS interfaces—alongside high-performance company websites.",
      },
      {
        q: "How do you approach SEO for modern JavaScript apps?",
        a: "We use server-side rendering and static generation in Next.js so search engines receive complete HTML, semantic headings, canonical URLs, and structured JSON-LD data.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    index: "02",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    icon: "Smartphone",
    image: "/images/services/mobile-app-development.webp",
    imageAlt: "Hands holding a smartphone displaying a clean mobile application interface",
    metaTitle: "Mobile App Development Services",
    metaDescription:
      "Cross-platform iOS and Android mobile applications designed for reliability, offline resilience, and intuitive daily workflows.",
    summary:
      "Reliable iOS and Android applications built with clean native-feel interfaces, secure API sync, and offline-ready workflows.",
    introduction:
      "Mobile software succeeds when it respects the user's time, battery, and connectivity. CodeThadam develops cross-platform mobile applications that pair responsive interfaces with dependable backend synchronization.",
    problemsAddressed: [
      "Maintaining separate iOS and Android codebases with duplicated effort",
      "Field or workforce apps that fail when network connectivity drops",
      "Clunky mobile interfaces adapted poorly from desktop layouts",
      "Unreliable push notifications, session handling, or media uploads",
    ],
    capabilities: [
      "Cross-platform iOS and Android development with shared business logic",
      "Role-based mobile workflows for staff, customers, and field teams",
      "Secure token authentication, biometric sign-in, and encrypted local storage",
      "App Store and Google Play release preparation and build pipelines",
    ],
    process: [
      { step: "01", title: "Workflow Mapping", detail: "Identify core mobile tasks, offline requirements, and device permissions." },
      { step: "02", title: "Mobile UX Prototyping", detail: "Design thumb-friendly navigation and clear visual states." },
      { step: "03", title: "App & API Integration", detail: "Build the mobile client alongside typed, versioned backend endpoints." },
      { step: "04", title: "Device Testing & Release", detail: "Verify behavior across Android and iOS screen sizes before store submission." },
    ],
    technologies: ["React Native", "Expo", "REST APIs", "Push Notifications", "SQLite / SecureStore"],
    relatedProjects: ["hrms-attendance-management", "task-management"],
    faqs: [
      {
        q: "Can one codebase target both iOS and Android?",
        a: "Yes. Using cross-platform frameworks like React Native lets us share core logic and UI across both platforms while still accessing native device capabilities.",
      },
      {
        q: "Can you build the backend API alongside the mobile app?",
        a: "Yes. We routinely design and build both the mobile application and its supporting backend services as a unified system.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    index: "03",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    icon: "Cpu",
    image: "/images/services/custom-software-development.webp",
    imageAlt: "Software engineers collaborating on custom system architecture and code",
    metaTitle: "Custom Software Development",
    metaDescription:
      "Bespoke business software, internal operational platforms, and workflow automation tailored to your exact operational requirements.",
    summary:
      "Tailored internal systems, workflow automation, and domain-specific software built around how your business actually operates.",
    introduction:
      "Off-the-shelf software often forces teams into awkward workarounds and disconnected spreadsheets. CodeThadam builds custom software tailored to your exact rules, permissions, and reporting needs—giving you full ownership of your operational core.",
    problemsAddressed: [
      "Critical business processes trapped in fragile spreadsheets and manual emails",
      "Paying for bloated SaaS licenses where only 15% of features are used",
      "Disconnected tools that require manual data re-entry between departments",
      "Unique compliance, approval, or calculation rules that packaged tools cannot model",
    ],
    capabilities: [
      "End-to-end internal operations, ERP-lite, and inventory/HR workflows",
      "Automated scheduling, background jobs, and document/report generation",
      "Role-based access control (RBAC) and audit-ready activity logs",
      "Legacy system modernization and incremental data migration",
    ],
    process: [
      { step: "01", title: "Operational Audit", detail: "Document existing bottlenecks, edge cases, and stakeholder roles." },
      { step: "02", title: "Domain Modeling", detail: "Design relational schemas and clear state transitions for your business rules." },
      { step: "03", title: "Iterative Delivery", detail: "Ship working modules in milestones so your team can validate early." },
      { step: "04", title: "Handover & Support", detail: "Provide clean documentation, deployment setup, and ongoing maintenance." },
    ],
    technologies: ["Node.js", "Python", "PostgreSQL", "Next.js", "Docker", "Background Workers"],
    relatedProjects: ["hrms-attendance-management", "automated-database-backup", "finlab"],
    faqs: [
      {
        q: "Who owns the source code for custom software?",
        a: "You do. Upon agreed project completion, the custom codebase and intellectual property belong to your organization.",
      },
      {
        q: "Can we start with a focused phase and expand later?",
        a: "Yes. We structure custom systems modularly so you can launch high-priority workflows first and add capabilities over time.",
      },
    ],
  },
  {
    slug: "saas-development",
    index: "04",
    title: "SaaS Development",
    shortTitle: "SaaS Development",
    icon: "Layers",
    image: "/images/services/saas-development.webp",
    imageAlt: "Minimalist SaaS analytics dashboard on a studio desktop monitor",
    metaTitle: "SaaS Product Development",
    metaDescription:
      "Multi-tenant SaaS engineering from MVP architecture to subscription billing, tenant isolation, and scalable cloud deployment.",
    summary:
      "Multi-tenant software products engineered from MVP to production—covering tenant isolation, billing, onboarding, and scale.",
    introduction:
      "Building a commercial SaaS product requires more than a working prototype. It demands clean tenant isolation, predictable billing flows, and an architecture that lets you ship customer-requested features without breaking existing accounts.",
    problemsAddressed: [
      "Early MVPs built without multi-tenancy or permission boundaries that require a full rewrite",
      "Complex subscription, trial, and role-management edge cases",
      "Slow onboarding flows that cause new sign-ups to drop off",
      "Lack of observability into system health and tenant usage",
    ],
    capabilities: [
      "Multi-tenant database and authentication architecture",
      "Subscription billing, invoicing, and plan-gating integrations",
      "Self-serve onboarding, team invitations, and workspace settings",
      "Admin consoles for customer support and operational visibility",
    ],
    process: [
      { step: "01", title: "Product Scoping", detail: "Separate must-have MVP workflows from post-launch enhancements." },
      { step: "02", title: "Multi-Tenant Core", detail: "Establish authentication, workspace isolation, and billing foundations." },
      { step: "03", title: "Feature Engineering", detail: "Build core product workflows with clean APIs and responsive UI." },
      { step: "04", title: "Production Readiness", detail: "Configure monitoring, backups, and zero-downtime deployment pipelines." },
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe / Billing", "Redis", "Cloud Infrastructure"],
    relatedProjects: ["task-management", "recruitment-job-portal", "finlab"],
    faqs: [
      {
        q: "Can you help take an idea from zero to a launchable MVP?",
        a: "Yes. We work with founders and product teams to define a focused v1 scope, design the UX, and engineer a production-grade MVP.",
      },
      {
        q: "How do you handle data isolation between SaaS customers?",
        a: "We enforce tenant boundaries at the database and API authorization layers, backed by automated checks so organizations only access their own records.",
      },
    ],
  },
  {
    slug: "api-development",
    index: "05",
    title: "API & Backend Development",
    shortTitle: "API & Backend",
    icon: "Server",
    image: "/images/services/api-development.webp",
    imageAlt: "Backend engineering desk showing API architecture and database logs",
    metaTitle: "API & Backend Development",
    metaDescription:
      "Secure, well-documented REST and GraphQL APIs, microservices, database architecture, and third-party system integrations.",
    summary:
      "Resilient backend systems, documented APIs, database architecture, and reliable integrations between your platforms.",
    introduction:
      "Every dependable digital product rests on a well-structured backend. CodeThadam designs and builds APIs, data pipelines, and integration layers that keep data consistent, secure, and fast under real-world load.",
    problemsAddressed: [
      "Brittle integrations between CRM, ERP, payment gateways, and internal tools",
      "Unindexed database queries causing slow responses and timeouts",
      "Undocumented endpoints that slow down frontend and mobile teams",
      "Inadequate input validation, rate limiting, or error handling",
    ],
    capabilities: [
      "RESTful and GraphQL API design with OpenAPI / Swagger documentation",
      "Relational database schema design, indexing, and query optimization",
      "Third-party webhook processing, payment, and external API integrations",
      "Automated background queues, scheduled jobs, and backup systems",
    ],
    process: [
      { step: "01", title: "Contract Design", detail: "Define clear request/response schemas, status codes, and auth rules." },
      { step: "02", title: "Data & Security Layer", detail: "Implement validated models, migrations, and least-privilege access." },
      { step: "03", title: "Integration & Resilience", detail: "Add retries, idempotency keys, and structured error logging." },
      { step: "04", title: "Load & Contract Verification", detail: "Test edge cases, latency, and integration behavior before release." },
    ],
    technologies: ["Node.js", "Express / Fastify", "Python", "PostgreSQL", "MySQL", "Docker"],
    relatedProjects: ["automated-database-backup", "crosscurrencyfx"],
    faqs: [
      {
        q: "Can you integrate our software with third-party payment or accounting APIs?",
        a: "Yes. We build fault-tolerant integrations with webhook verification, idempotency, and clear error reporting.",
      },
      {
        q: "Do you provide API documentation for our internal developers?",
        a: "Yes. Every backend engagement includes clear endpoint documentation and environment setup instructions.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    index: "06",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    icon: "Compass",
    image: "/images/services/ui-ux-design.webp",
    imageAlt: "UI/UX designer sketching web and mobile wireframes on a tablet and sketchbook",
    metaTitle: "UI/UX Design Services",
    metaDescription:
      "Clear, user-centered interface design, wireframing, design systems, and interactive prototypes built for real engineering handoff.",
    summary:
      "Clean, purposeful interface design, information architecture, and component systems built for real-world usability.",
    introduction:
      "Good design is not decoration—it is clarity. CodeThadam designs interfaces that reduce cognitive load, guide users through complex workflows, and translate cleanly into maintainable frontend code.",
    problemsAddressed: [
      "Complex business tools that require lengthy training just to complete basic tasks",
      "Visual inconsistency across screens as products grow",
      "Designs that look good in static mockups but break on real content or mobile screens",
      "High drop-off rates during sign-up, checkout, or multi-step forms",
    ],
    capabilities: [
      "User flow mapping and low-to-high fidelity wireframing",
      "Accessible, WCAG-conscious color, typography, and spacing systems",
      "Responsive web and mobile interface design",
      "Developer-ready component specifications and interactive prototypes",
    ],
    process: [
      { step: "01", title: "User & Flow Analysis", detail: "Clarify user goals, edge cases, and information hierarchy." },
      { step: "02", title: "Wireframes & Structure", detail: "Establish layout rhythm and navigation before visual styling." },
      { step: "03", title: "Visual System & UI", detail: "Apply typography, brand tokens, and interactive component states." },
      { step: "04", title: "Engineering Handoff", detail: "Review implementation fidelity across breakpoints and accessibility states." },
    ],
    technologies: ["Design Systems", "Responsive Grids", "WCAG Accessibility", "Interactive Prototyping"],
    relatedProjects: ["events-management", "finlab", "task-management"],
    faqs: [
      {
        q: "Can we engage CodeThadam for UI/UX design before committing to full development?",
        a: "Yes. Many clients start with a focused discovery and UI/UX design phase to validate flows and scope before engineering begins.",
      },
      {
        q: "Do you design with accessibility in mind?",
        a: "Yes. Contrast ratios, keyboard navigation, focus states, and readable typography are built into our design system from the start.",
      },
    ],
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug);
}
