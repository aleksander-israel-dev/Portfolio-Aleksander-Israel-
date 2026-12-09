# Aleksander "Sasha" Israel — Portfolio

**Live site:** https://portfolio-aleksander-israel.vercel.app

## About me

I'm a junior backend developer based in Tallinn, Estonia. I'm learning full-stack development at kood/Jõhvi, mostly on the backend side: Java, Spring Boot and PostgreSQL. In my cohort I'm in the top 10%, and I've kept that up while working 12-hour shifts.

Before I started coding, I worked at Elisa as the link between business staff and developers. I wrote question flows for Annika, Elisa's customer service chatbot, and reviewed developers' SQL queries.

Right now I'm looking for a paid internship or a junior developer role.

📫 [LinkedIn](https://www.linkedin.com/in/aleksander-israel/) · [Email](mailto:aleksander.ai.israel@gmail.com)

## About this site

A personal portfolio site with my projects, tech stack and experience.

- **Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui
- **Mobile first:** responsive layout for phone, tablet and desktop
- **Day and night mode:** uses next-themes and follows the visitor's system setting
- **Data-driven:** everything shown on the site comes from one typed data file (`src/data/portfolio.ts`), so the content is kept apart from the components
- **Static:** each project page is generated at build time with `generateStaticParams`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.