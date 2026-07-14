import type { Project } from "./types";

export const ACCENT = "#2DD4BF";

export const NAV_LINKS = ["Work", "Services", "About", "Process", "Contact"];

export const HERO_WORDS = ["CRAFT.", "CREATE.", "CONVERT.", "CONNECT."];

export const STATS = [
  { val: 120, suf: "+",  label: "Projects Delivered",  sub: "Across 4 continents" },
  { val: 98,  suf: "%",  label: "Client Satisfaction", sub: "Measured every project" },
  { val: 8,   suf: "+",  label: "Years Active",         sub: "Est. 2016" },
  { val: 35,  suf: "+",  label: "Team Members",         sub: "Designers, devs & strategists" },
  { val: 40,  suf: "M+", label: "Users Reached",        sub: "Across all campaigns" },
  { val: 3,   suf: "×",  label: "Average ROI",          sub: "For brand clients" },
];

export const SERVICES = [
  { n: "01", title: "Brand Identity",    desc: "Strategy-led visual systems — logomarks, type, colour, and guidelines that make your brand impossible to ignore.", tags: ["Logomark", "Typography", "Guidelines"] },
  { n: "02", title: "Web Design & Dev",  desc: "Pixel-perfect, performance-first websites and web apps built for conversion, speed, and delight.",                  tags: ["UI/UX", "React", "Next.js"] },
  { n: "03", title: "Digital Marketing", desc: "Data-driven campaigns across search, social, and email that turn traffic into loyal customers.",                     tags: ["SEO", "Paid Ads", "CRM"] },
  { n: "04", title: "Motion & Video",    desc: "Animation and video production that brings your brand story to life across every touchpoint.",                       tags: ["Motion", "Explainers", "Reels"] },
];

export const PROJECTS: Project[] = [
  {
    title: "NovaPay", cat: "Fintech Rebrand", year: "2024", wide: true,
    img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=700&fit=crop&auto=format",
    imgHi: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1800&h=1200&fit=crop&auto=format",
    role: "Brand Identity · UI Design", duration: "12 weeks",
    blurb: "Full rebrand + design system that helped land a $12M Series A.",
    overview: "NovaPay needed a complete visual overhaul to compete in the crowded fintech space. We redesigned everything — logomark, colour system, motion language, and a full design system.",
    deliverables: ["Logomark & wordmark", "Full design system", "Motion guidelines", "App UI redesign", "Marketing site"],
    result: "40% uplift in sign-ups within 60 days. NovaPay raised a $12M Series A three months post-rebrand.",
    tagline: "A fintech brand rebuilt from the logomark up, for a Series A raise.",
    problem: "NovaPay looked like a decade-old bank, not the fast, trustworthy payments layer it actually was. Investors and users alike were reading the dated UI as a signal of dated engineering.",
    process: ["Audit the existing brand and product against category leaders", "Design a new logomark, colour system and type scale", "Prototype the motion language in the actual product UI", "Roll the system out across app, marketing site and pitch deck"],
    features: ["Dynamic colour system", "Custom numeral set for balances", "Reusable motion primitives", "Dark and light app themes"],
    techStack: ["Figma", "React", "Framer Motion", "Tailwind CSS"],
    challenges: "The team needed to ship the new UI without pausing feature work, so the design system had to be adopted incrementally, screen by screen, without ever looking half-finished.",
    solutions: "We shipped a token-based design system first, then migrated screens in priority order — starting with onboarding and the dashboard, the two screens investors would see first.",
  },
  {
    title: "Bloom", cat: "E-commerce Platform", year: "2024", wide: false,
    img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=700&h=800&fit=crop&auto=format",
    imgHi: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=1200&h=1400&fit=crop&auto=format",
    role: "Web Design · Development", duration: "16 weeks",
    blurb: "A luxury floral storefront that lifted conversion from 1.8% to 4.2%.",
    overview: "A luxury floral e-commerce brand that needed a digital presence as beautiful as its products. We built the full platform — from browsing to checkout to post-purchase.",
    deliverables: ["UX research", "Visual design system", "Custom React storefront", "CMS integration", "Email flows"],
    result: "Conversion rate increased from 1.8% to 4.2%. Average order value up 28%.",
    tagline: "A luxury floral storefront rebuilt end-to-end, from browsing to checkout.",
    problem: "The old storefront looked cheap next to the product it was selling — slow to load, generic templates, and a checkout flow that lost a third of buyers before payment.",
    process: ["Map the full purchase journey and find drop-off points", "Design a visual system worthy of the product photography", "Build a custom React storefront on a headless CMS", "Instrument and A/B test the checkout flow"],
    features: ["Same-day delivery scheduler", "Editorial-style product pages", "Guest checkout in two steps", "Post-purchase care email flows"],
    techStack: ["React", "Next.js", "Shopify Headless", "Framer Motion"],
    challenges: "Photography-heavy pages kept loading slowly on mobile, which was over 70% of traffic, directly hurting conversion.",
    solutions: "We rebuilt the image pipeline with responsive, lazily-loaded assets and moved checkout to a single scrollable step, cutting mobile load time by more than half.",
  },
  {
    title: "Forte", cat: "Music App UI", year: "2023", wide: false,
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&h=800&fit=crop&auto=format",
    imgHi: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=1400&fit=crop&auto=format",
    role: "Product Design · Prototyping", duration: "10 weeks",
    blurb: "Music discovery app UI — 4.8★ launch, featured by Apple.",
    overview: "Forte is an independent music discovery app for serious listeners. We designed the full product experience — onboarding, listening, social sharing, and artist pages.",
    deliverables: ["User research", "Information architecture", "Full UI kit", "Interactive prototype", "Handoff docs"],
    result: "4.8★ App Store rating at launch. Featured by Apple in 'Apps We Love'.",
    tagline: "A music discovery app designed for listeners, not algorithms.",
    problem: "Existing discovery apps optimised for endless scrolling, not actually finding music you'd love. Forte needed a product identity built around intentional listening.",
    process: ["Interview serious listeners about how they actually discover music", "Design an information architecture around artists and scenes, not just playlists", "Build a full UI kit and interactive prototype", "Test with beta listeners before handoff to engineering"],
    features: ["Scene-based discovery feed", "Artist-first social sharing", "Offline crate builder", "Adaptive dark mode player"],
    techStack: ["Figma", "React Native", "Principle"],
    challenges: "Balancing a rich, editorial visual style with the performance demands of a media-heavy mobile app was a constant tension throughout the build.",
    solutions: "We designed a lightweight component system with strict image and animation budgets per screen, keeping the editorial feel without sacrificing frame rate.",
  },
  {
    title: "GreenPath", cat: "Sustainability Dashboard", year: "2023", wide: true,
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop&auto=format",
    imgHi: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1800&h=1200&fit=crop&auto=format",
    role: "Web App · Brand Identity", duration: "20 weeks",
    blurb: "Carbon-tracking dashboard that onboarded 35 enterprise clients in Q1.",
    overview: "GreenPath helps enterprise companies track carbon footprint. We built a full-stack dashboard with real-time data visualisation, reporting tools, and a refreshed brand identity.",
    deliverables: ["Brand identity", "Dashboard UI", "Data viz system", "React web app", "API integration"],
    result: "35 enterprise clients onboarded in Q1 2024. Secured $8M seed funding.",
    tagline: "A carbon-tracking dashboard built to make sustainability reporting legible.",
    problem: "Enterprise sustainability teams were stuck exporting carbon data into spreadsheets just to make sense of it — GreenPath's own dashboard was too dense to use in board meetings.",
    process: ["Shadow sustainability teams to understand their reporting workflow", "Design a data visualisation system for non-technical stakeholders", "Build the dashboard and reporting exports in React", "Integrate with clients' existing emissions APIs"],
    features: ["Real-time emissions dashboard", "Board-ready PDF exports", "Multi-site comparison view", "Custom alert thresholds"],
    techStack: ["React", "D3.js", "TypeScript", "Node.js"],
    challenges: "Emissions data arrived in wildly inconsistent formats from client to client, which made a single unified dashboard hard to guarantee.",
    solutions: "We built a normalisation layer with clear validation feedback, so onboarding a new client's data became a guided process rather than a manual cleanup job.",
  },
  {
    title: "Luma Hotels", cat: "Digital Experience", year: "2023", wide: false,
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&h=800&fit=crop&auto=format",
    imgHi: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=1400&fit=crop&auto=format",
    role: "Brand · Web · Booking UX", duration: "14 weeks",
    blurb: "Rebuilt booking UX — direct bookings up 62%, OTA reliance cut.",
    overview: "A boutique hotel group entering three new markets. We created a cohesive digital identity and rebuilt the booking experience to reduce drop-off and increase direct bookings.",
    deliverables: ["Brand refresh", "Website redesign", "Booking flow UX", "Photography art direction", "Email campaigns"],
    result: "Direct bookings up 62%. OTA dependency reduced from 70% to 41%.",
    tagline: "A boutique hotel group's booking experience, rebuilt to compete with OTAs.",
    problem: "Guests were booking through third-party sites even after visiting Luma's own website, because the booking flow was slower and less trustworthy-feeling than the OTA alternatives.",
    process: ["Benchmark the booking flow against leading OTAs", "Refresh the brand identity across all three new markets", "Redesign and rebuild the booking flow end to end", "Art-direct new photography for each property"],
    features: ["One-page booking flow", "Real-time rate comparison vs OTAs", "Property-specific micro-sites", "Automated confirmation email flows"],
    techStack: ["Webflow", "React", "Stripe"],
    challenges: "Each property had its own inconsistent rate data and photography, making a cohesive cross-property experience difficult without a shared design system.",
    solutions: "We built a shared component library and content model so every property site inherited the same booking flow and visual system, customised only where it mattered.",
  },
  {
    title: "Nexus SaaS", cat: "Marketing Site", year: "2024", wide: false,
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=800&fit=crop&auto=format",
    imgHi: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=1400&fit=crop&auto=format",
    role: "Web Design · Development", duration: "8 weeks",
    blurb: "High-converting Series B site — trial sign-ups doubled MoM.",
    overview: "Nexus needed a high-converting marketing site for their Series B fundraise. We designed and built a performant site with strong storytelling, social proof, and lead-gen.",
    deliverables: ["Messaging strategy", "Visual design", "Next.js build", "CMS setup", "Analytics & A/B testing"],
    result: "Trial sign-ups doubled MoM. Site cited by investors as a key trust signal.",
    tagline: "A high-converting marketing site built for a Series B fundraise.",
    problem: "Nexus's existing site buried its product story under generic SaaS marketing copy, and investors kept asking the founders to just explain the product in the room instead.",
    process: ["Workshop core messaging with the founding team", "Design a narrative-led homepage and pricing page", "Build on Next.js with CMS-driven case studies", "Set up analytics and A/B testing from day one"],
    features: ["Interactive product walkthrough", "Investor-ready metrics section", "CMS-driven case studies", "Built-in A/B testing framework"],
    techStack: ["Next.js", "Tailwind CSS", "Sanity CMS", "Vercel"],
    challenges: "The founders wanted to show every feature on the homepage, which was diluting the core story that mattered most to both trial users and investors.",
    solutions: "We restructured the homepage around a single core narrative, moving the full feature list to a dedicated page — sign-ups and time-on-page both improved.",
  },
];

export const PROCESS = [
  { n: "01", title: "Discovery", body: "Deep-dive research: market analysis, audience mapping, and competitor audits before a single concept." },
  { n: "02", title: "Strategy",  body: "One clear direction. Positioning, voice, and success criteria locked in before design begins." },
  { n: "03", title: "Design",    body: "Explore, iterate, refine — until the solution is both beautiful and purposeful." },
  { n: "04", title: "Launch",    body: "Ship, monitor, and optimise. Your launch day is the beginning, not the finish line." },
];

export const BRANDS = [
  ["Spotify", "Nike", "Airbnb", "Stripe", "Notion", "Figma"],
  ["Shopify", "Atlassian", "Webflow", "Linear", "Vercel", "Framer"],
  ["Intercom", "Loom", "Miro", "Airtable", "Monday", "Asana"],
];

/** SVG blob morph paths */
export const BP = [
  "M70,-65C85,-42,85,-18,76,10C67,38,49,70,24,82C-1,94,-33,86,-56,68C-79,50,-93,22,-92,-8C-91,-38,-75,-70,-51,-84C-27,-98,4,-114,30,-105C56,-96,55,-88,70,-65Z",
  "M62,-72C78,-52,82,-26,76,4C70,34,54,66,30,80C6,94,-26,90,-52,74C-78,58,-98,30,-98,-2C-98,-34,-78,-70,-51,-84C-24,-98,10,-110,36,-100C62,-90,46,-92,62,-72Z",
  "M55,-78C72,-58,80,-32,78,-4C76,24,64,54,42,72C20,90,-12,96,-42,84C-72,72,-100,42,-104,8C-108,-26,-88,-64,-60,-82C-32,-100,4,-118,30,-108C56,-98,38,-98,55,-78Z",
  "M68,-60C82,-38,84,-12,76,18C68,48,50,80,24,90C-2,100,-36,88,-60,66C-84,44,-98,12,-96,-20C-94,-52,-76,-84,-48,-94C-20,-104,18,-92,44,-82C70,-72,54,-82,68,-60Z",
];
