/**
 * Selected work. Only real, verified projects go here: no invented clients,
 * outcomes or statistics. Leave a field empty ("" or []) until it's confirmed;
 * empty fields are simply not shown on the site.
 * Screenshots use sample data (no real records); any personal names on screen
 * are blurred.
 */
export type WorkStatus = "live" | "in-progress";

export type WorkImage = {
  src: string;
  alt: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  /** Client name, if the client is happy to be named. */
  client: string;
  category: string;
  /** Short description for cards. */
  summary: string;
  problem: string;
  solution: string;
  results: string;
  /** Technologies used, where verified. */
  stack: string[];
  images: WorkImage[];
  status: WorkStatus;
  /** The live site, if it's public. */
  url?: string;
  /** Set true for a clearly labelled concept or demonstration project. */
  concept?: boolean;
  /** Illustration shown until real screenshots are added. */
  preview: "website" | "shop" | "dashboard";
};

export const work: WorkItem[] = [
  {
    slug: "savannah-minimart-pos",
    title: "Savannah Minimart POS",
    client: "Savannah Minimart",
    category: "Business Systems · Point of Sale",
    summary:
      "A point-of-sale and inventory system for a Kenyan minimart: M-Pesa, offline sales, thermal receipts and live reports for the owner.",
    problem:
      "The shop ran on paper. Sales, stock and the books were tracked by hand, every total meant a manual calculation, and the owner had no live view of stock or takings. The internet in the shop isn't always reliable, and money and stock had to add up exactly for every cashier and every partner in the business.",
    solution:
      "A till that runs in the browser on any device, with a barcode scanner, cash, M-Pesa and card payments, and 80mm receipts with a cash drawer. Sales keep going when the connection drops and sync when it returns. Behind it: inventory with low-stock alerts and an audit trail, an owner dashboard with revenue, costs and close-of-day reports, partner profit splits, and roles so cashiers see only what they need.",
    results:
      "The shop runs on the system day to day. Sales, stock, calculations and reports that used to be done by hand on paper now happen automatically from the till.",
    stack: ["React", "Supabase", "PostgreSQL", "Offline PWA", "Node.js"],
    images: [
      {
        src: "/work/savannah-minimart/dashboard.webp",
        alt: "The Savannah Minimart POS owner dashboard with revenue, M-Pesa sales, low-stock alerts and recent sales (sample data)",
      },
    ],
    status: "live",
    preview: "dashboard",
  },
  {
    slug: "namelok-naretoi",
    title: "Namelok Naretoi website and management system",
    client: "Namelok Naretoi Home",
    category: "Business Systems · Website",
    summary:
      "A public website and records system for a children's home in Narok: children, donors, donations, expenses and volunteers in one place.",
    problem:
      "The home, which has supported disabled children and girls rescued from FGM and early marriage since 1991, needed a website that tells its story and makes it easy to give, and one place for staff to keep track of the children in their care, donors and donations, expenses, volunteers and school outreach. Staff also had to be able to update the website without touching code.",
    solution:
      "A public website with stories, a gallery, donations and contact, and an admin dashboard for children, donors, donations, expenses, volunteers, school visits, a shared calendar and reports. The same dashboard publishes stories and photos to the website. Records about children are protected at the database, so only signed-in staff can see them, and every change is logged.",
    results: "Children, donors and money are tracked in one place, and staff update the website themselves.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    images: [
      {
        src: "/work/namelok-naretoi/dashboard.webp",
        alt: "The Namelok Naretoi dashboard with children in care, donations by month and a calendar (sample data)",
      },
    ],
    status: "live",
    url: "https://namelok-naretoi-home.netlify.app/",
    preview: "dashboard",
  },
  {
    slug: "nula-leer",
    title: "Nula Leer online shop",
    client: "Nula Leer",
    category: "Web Development · E-commerce",
    summary:
      "An online shop for a handmade leather goods brand in Nairobi, with M-Pesa and card payments and a dashboard that takes each order from payment to delivery.",
    problem:
      "Nula Leer sells online first, to customers in Kenya and abroad. Without a shop, every order would mean back-and-forth on WhatsApp to agree the price, collect payment and arrange delivery, all tracked by hand.",
    solution:
      "A shop with collections, product pages, cart and checkout, where customers pay by M-Pesa or card on a secure payment page. Prices are worked out on the server and an order counts as paid only when the payment is confirmed in full. A dashboard runs every order through to delivery, and customers get an email and an SMS when their order is paid and when it ships.",
    results: "",
    stack: ["React", "Node.js", "Supabase", "PostgreSQL", "Paystack"],
    images: [
      {
        src: "/work/nula-leer/shop.webp",
        alt: "The Nula Leer shop homepage: leather goods, made by hand to be carried every day",
      },
      {
        src: "/work/nula-leer/dashboard.webp",
        alt: "The Nula Leer order dashboard with sales, orders by status and best sellers (sample data)",
      },
    ],
    status: "in-progress",
    url: "https://nulaleer.netlify.app/",
    preview: "shop",
  },
  {
    slug: "anika",
    title: "ANIKA Initiative website and admin desk",
    client: "ANIKA Initiative",
    category: "Web Development · CMS and CRM",
    summary:
      "A public website, an admin desk for events, contacts and partners, and a WhatsApp assistant for a Pan-African arts nonprofit.",
    problem:
      "ANIKA works across five African countries using spoken word, theatre and visual art. It needed a home online where people can find events, register, read impact stories and give via M-Pesa, plus a back office for contacts, events, registrations, applications, partners and donations, and a way to answer people on WhatsApp.",
    solution:
      "A public website with programmes, events and registration, impact stories, a gallery and M-Pesa donations, built from ANIKA's brand guide. An admin desk manages contacts, events, registrations, applications, partners and content, and a WhatsApp assistant answers common questions, hands harder ones to a person and sends broadcasts. Built by a team of five developers and handed over to the organization.",
    results: "Events, registrations and contacts run from one desk, with WhatsApp updates built in.",
    stack: ["React", "Tailwind CSS", "Flask", "SQLAlchemy"],
    images: [
      {
        src: "/work/anika/website.webp",
        alt: "The ANIKA Initiative homepage: Silence kills, art airs",
      },
      {
        src: "/work/anika/admin.webp",
        alt: "The ANIKA admin desk with donations, upcoming events and registrations (sample data)",
      },
    ],
    status: "live",
    url: "https://anikainitiative.com/",
    preview: "website",
  },
  {
    slug: "mia-mai",
    title: "Mia Mai Limited website and company profile",
    client: "Mia Mai Limited",
    category: "Web Development · Branding",
    summary:
      "A company website and matching company profile for a procurement and supply business, built to show its products and bring in quote requests.",
    problem:
      "Mia Mai supplies food, hospitality products, packaging and uniforms to hotels, NGOs, government institutions and retailers. It needed a professional site that explains what it does, shows its product range and turns visitors into quote requests, plus a company profile to send to prospective clients and attach to tenders.",
    solution:
      "A fast, responsive website with a clear first impression, a product catalogue and \"Get a quote\" calls to action, built without a framework so it loads quickly on mobile data. A matching company profile, in the same colours, is structured like a pitch and exported as a PDF for screen and print.",
    results: "One brand online and on paper, with a profile ready to attach to tenders.",
    stack: ["HTML", "CSS", "JavaScript"],
    images: [
      {
        src: "/work/mia-mai/website.webp",
        alt: "The Mia Mai Limited homepage: your trusted procurement and supply partner",
      },
    ],
    status: "live",
    url: "https://miamailimited.netlify.app/",
    preview: "website",
  },
];
