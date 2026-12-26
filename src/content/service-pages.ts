/**
 * Copy for each service's own page (/services/<slug>), keyed by service slug.
 * Kept apart from services.ts, which the contact form loads in the browser.
 * Only describe what UndaNova really offers: no prices, timelines, clients or
 * results that haven't been confirmed.
 */
export type ServicePage = {
  /** Page heading and browser/search title (" | UndaNova" is added to the title). */
  title: string;
  /** Search result description, up to about 155 characters. */
  metaDescription: string;
  intro: string;
  overviewTitle: string;
  overview: string[];
  /** One line for each item in the service's `included` list, keyed by that item. */
  includedDetails: Record<string, string>;
  /** Situations where this service is the right fit. */
  signs: string[];
  /** Related projects (slugs from work.ts). */
  work: string[];
  faqs: { question: string; answer: string }[];
};

export const servicePages: Record<string, ServicePage> = {
  "web-development": {
    title: "Web Development in Kenya",
    metaDescription:
      "Website design and development in Kenya: business websites, online shops with M-Pesa and web portals that load quickly and work on every phone.",
    intro:
      "Business websites, online shops and web portals that explain what you do, work well on a phone and make it easy for customers to get in touch or buy.",
    overviewTitle: "A website that does a job.",
    overview: [
      "For many customers, your website is the first contact they have with your organization. Often they see it on a phone, on mobile data, with a few minutes to decide whether to trust you.",
      "We start with what the site needs to achieve: more inquiries, online sales, donations or registrations. The structure, words and design follow from that, so visitors always have a clear next step.",
    ],
    includedDetails: {
      "Business and corporate websites": "A clear picture of who you are, what you offer and how to reach you.",
      "Landing pages": "A single focused page for a campaign, product or event.",
      "E-commerce websites": "Products, cart, checkout and order management, with M-Pesa and card payments.",
      "Web portals": "Sign-in areas where customers, members or staff find what they need.",
      "Content-driven websites": "News, stories, events and resources your own team can publish.",
      "Website maintenance and optimization": "Updates, fixes and speed improvements for a site you already have.",
    },
    signs: [
      "You have no website, and customers only find you by word of mouth or social media.",
      "Your current site is slow, dated or hard to use on a phone.",
      "You sell through messages and want customers to order and pay online.",
      "Only a developer can change your website, so it is always out of date.",
    ],
    work: ["nula-leer", "mia-mai"],
    faqs: [
      {
        question: "How much does a website cost in Kenya?",
        answer:
          "It depends on the number of pages, the features you need and how much content is ready. A small business website costs far less than an online shop with payments and order management. Tell us what you need and any budget you have in mind, and we'll suggest a scope that fits.",
      },
      {
        question: "Can customers pay by M-Pesa on the website?",
        answer:
          "Yes. We can build M-Pesa and card payments into an online shop, a donation page or a booking form. The Nula Leer online shop is an example, with both options at checkout.",
      },
      {
        question: "Can we update the website ourselves?",
        answer:
          "Yes, if that's something you need. We can include a simple dashboard where your team edits content, stories and photos without touching code.",
      },
      {
        question: "Can you improve a website we already have?",
        answer:
          "Yes. We can look at the speed, structure and mobile experience of your current site, then advise whether to improve it or rebuild it.",
      },
    ],
  },
  "custom-software": {
    title: "Custom Software Development in Kenya",
    metaDescription:
      "Custom software development in Kenya: web applications, internal tools, client portals and APIs built around the way your organization works.",
    intro:
      "Web applications, internal tools and portals built around your workflow, for the work that ready-made software doesn't handle well.",
    overviewTitle: "Built around the way you work.",
    overview: [
      "Ready-made software is often the right choice, and we'll say so when it is. But when your team keeps working around a tool, copying data between systems or paying for features nobody uses, software made for your process can be the better investment.",
      "We learn how the work is done today, agree what the first version must do and build from there. You see the software as it takes shape, so changes happen early, when they are easier to make.",
    ],
    includedDetails: {
      "Custom web applications": "Software that runs in the browser, on the computers and phones you already have.",
      "Internal business applications": "Tools for your own team, with the right access for each role.",
      "SaaS product development": "Turning a product idea into software your customers can sign up for.",
      "Client and member portals": "A secure place for people to see their records, requests or documents.",
      "Workflow-based applications": "Requests, approvals and handovers that move from one person to the next.",
      "API development": "Reliable ways for your systems to share data with other software.",
    },
    signs: [
      "Your process doesn't fit any of the tools you've tried.",
      "Important work depends on a spreadsheet that only one person understands.",
      "Your team types the same information into more than one system.",
      "You have an idea for a software product and need a team to design and build it.",
    ],
    work: ["savannah-minimart-pos", "anika"],
    faqs: [
      {
        question: "Should we buy ready-made software or build our own?",
        answer:
          "Buy when a ready-made tool covers most of what you need at a fair price. Build when your process is unusual, when you'd need several tools to do one job or when the software is part of what you sell. We can help you compare the two before you commit.",
      },
      {
        question: "How long does custom software take to build?",
        answer:
          "It depends on the scope. We suggest starting with a first version that solves the most important problem, then adding to it once people are using it. We plan the stages with you before building begins.",
      },
      {
        question: "Can the software work when the internet is unreliable?",
        answer:
          "Yes, where the work calls for it. The Savannah Minimart till keeps recording sales when the connection drops, then syncs when it returns.",
      },
      {
        question: "Can you connect it to the systems we already use?",
        answer:
          "Usually, yes. If your current software has an API or can export its data, we can normally link the two. We check this early, because it affects the plan.",
      },
    ],
  },
  "business-systems": {
    title: "Business Management Systems in Kenya",
    metaDescription:
      "Business management systems in Kenya: point of sale, inventory, CRM, booking and records systems for businesses, schools and NGOs.",
    intro:
      "Point of sale, inventory, CRM, booking and records systems that put the information you run on in one place.",
    overviewTitle: "One place for the whole picture.",
    overview: [
      "When sales are in a notebook, stock is in a spreadsheet and customer details are in someone's phone, simple questions take hours to answer. What sold this week? What is running low? Who hasn't paid?",
      "A good management system records things once, as they happen, and turns them into reports you can trust. We design it around the people who will use it every day, so it's quicker than the paper it replaces.",
    ],
    includedDetails: {
      "Customer relationship management (CRM)": "Contacts, conversations and follow-ups in one shared record.",
      "Inventory management systems": "Stock levels, low-stock alerts and a history of every change.",
      "Administrative dashboards": "The day's key figures at a glance, with the detail one click away.",
      "Booking and reservation systems": "Availability, bookings and schedules without double entries.",
      "Business management platforms": "Sales, expenses, people and records working together.",
      "Reporting and data management systems": "Clean data and regular reports without manual calculations.",
    },
    signs: [
      "Closing the day or the month means adding up figures by hand.",
      "Stock and cash don't always match, and it's hard to find out why.",
      "Records are spread across notebooks, spreadsheets and phones.",
      "You need to control who can see or change sensitive information.",
    ],
    work: ["savannah-minimart-pos", "namelok-naretoi"],
    faqs: [
      {
        question: "Can you build a point-of-sale system with M-Pesa?",
        answer:
          "Yes. The Savannah Minimart POS takes cash, M-Pesa and card payments, prints receipts and updates stock with every sale.",
      },
      {
        question: "Do you build systems for schools and NGOs?",
        answer:
          "Yes. We work with businesses, NGOs, schools and other organizations. For Namelok Naretoi Home, we built one system for children's records, donors, donations, expenses and volunteers.",
      },
      {
        question: "Can we move our existing records into the new system?",
        answer:
          "In most cases, yes. Spreadsheets can usually be cleaned up and imported. Paper records need to be typed in, so we help you decide what is worth bringing across.",
      },
      {
        question: "How do you control who sees what?",
        answer:
          "We set up roles, so each person sees only what their work requires. A cashier, for example, can record sales without seeing profit reports.",
      },
    ],
  },
  "ui-ux-design": {
    title: "UI/UX Design in Kenya",
    metaDescription:
      "UI/UX design in Kenya for websites, apps and business systems: user research, wireframes, prototypes and design systems people find easy to use.",
    intro:
      "Interface and experience design for websites, apps and business systems, so people can finish what they came to do without help.",
    overviewTitle: "Clear to use, from the first screen.",
    overview: [
      "When people abandon a form, call for help or go back to paper, the cause is often the design. The features may all be there, but the next step isn't obvious.",
      "We look at who will use the product, what they need to do and where they get stuck. Then we sketch, prototype and refine the screens before development, when changing your mind is quick and inexpensive.",
    ],
    includedDetails: {
      "User interface design": "Screens with clear type, colour and spacing that match your brand.",
      "User experience research": "Learning what people need and where they struggle, before designing.",
      "Wireframing and prototyping": "Simple layouts and clickable drafts you can try before anything is built.",
      "Responsive interface design": "Layouts planned for small phones as carefully as for large screens.",
      "Design systems": "Reusable components and rules that keep a growing product consistent.",
      "Usability improvements": "Finding and fixing the points where people slow down or give up.",
    },
    signs: [
      "People start a form, order or sign-up but don't finish it.",
      "Your team needs repeated training to use its own software.",
      "Your product has grown screen by screen and no longer feels consistent.",
      "You want to test an idea with real users before paying to build it.",
    ],
    work: ["nula-leer", "anika"],
    faqs: [
      {
        question: "What is the difference between UI and UX design?",
        answer:
          "UX (user experience) design is about how a product works: the steps, the order and whether people reach their goal. UI (user interface) design is about what they see and touch: layout, type, colour and buttons. Most products need both.",
      },
      {
        question: "Can you design a product that another team will build?",
        answer:
          "Yes. Design can be a project of its own. Tell us who will build the product, so we can prepare the designs in a form that suits them.",
      },
      {
        question: "Can you improve a product without redesigning everything?",
        answer:
          "Yes. It's often best to begin with the few screens that cause the most trouble, then decide whether anything more is needed.",
      },
      {
        question: "Do you design for accessibility?",
        answer:
          "Yes. We pay attention to readable text, strong contrast, clear labels and keyboard use, which make a product easier for everyone.",
      },
    ],
  },
  "automation-integrations": {
    title: "Business Automation & Integrations in Kenya",
    metaDescription:
      "Business automation in Kenya: connect M-Pesa, WhatsApp, SMS, email and the software you already use, and cut repetitive manual work.",
    intro:
      "We connect payments, messaging and the software you already use, so information moves without someone copying it by hand.",
    overviewTitle: "Let the routine work run itself.",
    overview: [
      "Confirming payments, sending the same messages, moving figures from one system to another: each task takes minutes, but together they fill hours and leave room for mistakes.",
      "We map the steps, find the ones a person doesn't need to do and connect the tools involved. People stay in charge of anything that needs judgment, and the system hands over to them when it should.",
    ],
    includedDetails: {
      "Workflow automation": "Reminders, approvals and updates that happen at the right moment.",
      "API integrations": "Direct connections between systems, including payment services.",
      "WhatsApp integrations": "Answers to common questions, updates and handover to a person.",
      "Third-party software integrations": "Linking the tools your team already relies on.",
      "Data synchronization": "The same, current information in every system that needs it.",
      "Process optimization": "Removing steps that no longer serve a purpose before automating the rest.",
    },
    signs: [
      "Someone checks payment messages and matches them to orders by hand.",
      "Your team answers the same questions on WhatsApp every day.",
      "Figures in one system don't agree with figures in another.",
      "Follow-ups are missed because they depend on someone remembering.",
    ],
    work: ["anika", "nula-leer"],
    faqs: [
      {
        question: "Can you automate WhatsApp messages for a business?",
        answer:
          "Yes. For ANIKA Initiative, we helped build a WhatsApp assistant that answers common questions, passes harder ones to a person and sends broadcasts. WhatsApp has its own rules and fees for business messaging, which we take into account when planning.",
      },
      {
        question: "Can M-Pesa payments be confirmed automatically?",
        answer:
          "Yes. A system can check each payment and update the order itself. In the Nula Leer shop, an order counts as paid only when the full payment is confirmed.",
      },
      {
        question: "Do we have to replace the software we use now?",
        answer:
          "Not usually. The aim is to connect what already works. We'd suggest a replacement only if a tool can't share its data or is causing the problem.",
      },
      {
        question: "Where should we start?",
        answer:
          "Start with one task that is frequent, follows clear rules and takes up real time. It's the quickest way to see whether automation is worth extending.",
      },
    ],
  },
  "digital-transformation": {
    title: "Digital Transformation Consulting in Kenya",
    metaDescription:
      "Digital transformation consulting in Kenya for businesses, NGOs and schools: process assessment, technology advice and a realistic plan.",
    intro:
      "Practical advice on where technology will help your organization most, what to do first and what can wait.",
    overviewTitle: "Start with the right problem.",
    overview: [
      "Going digital doesn't have to mean changing everything at once. Many organizations buy software first and look for a use afterwards. We work the other way round.",
      "We look at how work happens now, talk through what slows it down and compare the options, including simple and ready-made ones. You get a plan in plain language, with priorities you can act on at your own pace.",
    ],
    includedDetails: {
      "Digital strategy": "Clear goals and an order of priorities that suits your budget.",
      "Technology consultation": "Straightforward advice on tools, options and trade-offs.",
      "Business process assessment": "A close look at how work is done today and where time is lost.",
      "Digitization of manual processes": "Moving paper forms, registers and records to digital ones.",
      "Technology adoption planning": "Preparing people, data and routines for a new way of working.",
    },
    signs: [
      "You know you need to modernize but aren't sure where to begin.",
      "You've paid for software that people don't use.",
      "Paper records are slowing down work or putting information at risk.",
      "You're comparing proposals and want help understanding the options.",
    ],
    work: ["savannah-minimart-pos", "namelok-naretoi"],
    faqs: [
      {
        question: "What does digital transformation mean for a small organization?",
        answer:
          "Usually something modest: replacing a paper register, taking payments digitally or keeping records in one shared system. The point is to make daily work easier, not to adopt technology for its own sake.",
      },
      {
        question: "Do we need a big budget to start?",
        answer:
          "No. A good plan can begin with one process that costs you time or money today. What you learn there guides the next step.",
      },
      {
        question: "Will you only recommend custom software?",
        answer:
          "No. If a ready-made tool suits you, we'll recommend it. Custom software makes sense only when it solves something other tools can't.",
      },
      {
        question: "Can you also build what you recommend?",
        answer:
          "Yes. We design and build websites, software and business systems, so we can carry the plan through. You can also take the plan to another team.",
      },
    ],
  },
};
