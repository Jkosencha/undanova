# UndaNova

The website for UndaNova Digital Labs, an independent digital solutions and software development studio for businesses, startups, NGOs, schools and organizations in Kenya and Africa.

**We build what's next.** Live at [undanova.com](https://undanova.com).

## What's on the site

- **Home**: what UndaNova does, why clients choose it and how a project runs
- **About**: who we are, our mission, vision and values
- **Services**: an overview, plus a page for each of the six services: web development, custom software, business systems, UI/UX design, automation and integrations, and digital transformation consulting
- **Our Work**: selected projects, each with its own case study
- **Contact**: an inquiry form, sent by email
- **Privacy Policy** and **Terms of Service**

The site is designed mobile-first, for people on phones and mobile data.

## Built with

Next.js, React, TypeScript and Tailwind CSS. Hosted on Vercel, with Resend for contact form emails and Vercel Web Analytics for cookie-free visitor statistics.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open [localhost:3000](http://localhost:3000). Without a Resend API key in `.env.local`, contact form messages are logged to the server console instead of emailed.

## Where to edit

| What | Where |
|---|---|
| Contact details, social links and navigation | `src/lib/site.ts` |
| Services (names, summaries, what's included) | `src/content/services.ts` |
| Copy for each service page | `src/content/service-pages.ts` |
| Projects | `src/content/work.ts` |
| Approach, mission, vision and values | `src/content/studio.ts` |
| Colours and type | `src/app/globals.css` |
