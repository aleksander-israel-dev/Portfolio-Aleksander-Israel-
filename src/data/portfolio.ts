// =====================================================================
//  YOUR PORTFOLIO DATA — edit this file to change what the site shows.
//
//  Rules of thumb:
//  - Text goes inside "quotes". Lists go inside [ square brackets ],
//    with a comma after every item.
//  - Leave a link as "" (empty) and its button disappears from the site.
//  - Lines marked TODO are things I didn't know about you. Fill them in
//    or delete them.
//  - Save the file. With `npm run dev` running, the page updates by itself.
// =====================================================================

import type { Portfolio } from "./types";

export const portfolio: Portfolio = {
  name: "Aleksander Israel",
  nickname: "Sasha",
  role: "Junior Backend Developer · Java & Spring Boot",
  location: "Tallinn, Estonia",
  availability:
    "Open to a paid internship or junior role. Available part-time now (about 50 h/month) and full-time after a one-month notice period.",

  intro:
    "I'm a career changer learning full-stack development at kood/Jõhvi, with a focus on backend: Java, Spring Boot and PostgreSQL. Before coding, I worked alongside developers at Elisa and with customers in retail.",

  motto: "If you don't try, then you never know.",

  about: [
    "I started coding about a year ago at kood/Jõhvi, a project-based school where you learn by building and defending your work in teams. I kept a top-10% ranking in my cohort while working 12-hour shifts.",
    "At Elisa I was the link between business staff and developers. I wrote question flows for Annika, Elisa's customer service chatbot, reviewed and improved SQL queries, and pushed for fixes until they shipped.",
    "I want to understand the code I ship. When I get stuck I keep digging, and when something isn't done I say so.",
  ],

  // Keep 2–4 of them.
  highlights: [
    { value: "20-56%", label: "fewer repeat contacts after Annika chatbot fixes (by topic) in Elisa." },
    { value: "2nd", label: "voted by students and staff after a sprint" },
  ],

  // Languages
  languages: [
    { name: "English", level: "Fluent" }, 
    { name: "Estonian", level: "Fluent" }, 
    { name: "Russian", level: "Native" }, 
  ],

  // Tech stack, grouped.
  skillGroups: [
    {
      title: "Backend",
      note: "My focus. Comfortable with some guidance.",
      skills: ["Java", "Spring Boot", "REST APIs", "JPA / Hibernate", "Maven"],
    },
    {
      title: "Databases",
      note: "Comfortable with some guidance.",
      skills: ["PostgreSQL", "SQL", "Schema migrations"],
    },
    {
      title: "Frontend",
      note: "Learning. I've used these in team projects.",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Tools",
      skills: ["Git", "Docker", "Postman", "IntelliJ IDEA", "VS Code"],
    },
    {
      title: "Concepts I understand",
      note: "Haven't built these alone yet.",
      skills: ["JWT auth (access + refresh tokens)", "WebSockets / STOMP"],
    },
  ],

  experience: [
    {
      role: "Sales Consultant",
      place: "Euronics, Rocca al Mare",
      period: "May 2026 - present",
      points: [
        "Advise customers on electronics in a busy, people-facing role with 12-hour shifts.",
      ],
    },
    {
      role: "Service Quality Specialist",
      place: "Elisa",
      period: "Nov 2021 - May 2024",
      points: [
        "Worked closely with developers on internal tools for employees: placed requests and followed them through.",
        "Wrote question flows for Annika, Elisa's customer service chatbot. Over about 6 months, convinced developers to ship fixes; repeat contacts dropped 20-56% depending on topic.",
        "Reviewed and improved developers' SQL queries.",
      ],
    },
  ],

  education: [
    {
      role: "Full-Stack Development",
      place: "kood/Jõhvi",
      period: "Jan 2026 - present", 
      points: [
        "Self-paced, project-based program. Java is the main language.",
        "Top-10% cohort ranking while working full time.",
        "Voted 2nd place by students and staff after a sprint.",
      ],
    },
    {
      role: "Bachelor of Engineering, Mechanical Engineering",
      place: "TTK University of Applied Sciences",
      period: "2017 - 2021", 
      points: [
        "Relevant Coursework: Applied Mathematics, Systems Design, Technical Problem-Solving.",
        "Thesis: Focused on optimizing a technical process through analysis and iterative improvement - a methodology directly transferable to software development."
    ]},
  ],

  // Projects. Each one gets a card on the home page AND its own page
  // at /projects/<slug>. To add a project, copy a whole { ... } block.
  projects: [
    {
      slug: "matchme",
      title: "Vibely",
      tagline: "Full-stack app that matches people into friendships by interests and distance.",
      status: "Graded",
      year: "2026",
      team: "Team of 3",
      featured: true,
      stack: ["Java", "Spring Boot", "PostgreSQL", "Next.js", "TypeScript", "Cloudinary", "Nominatim"],
      overview:
        "Vibely is a friend-matching web app built by a team of three, then defended and graded at kood/Jõhvi. Users create a profile, upload photos, get matched with nearby people and chat with them.",
      myPart: [
        "Connected the profile page and sidebar to real logged-in user data.",
        "Built the full photo upload pipeline with Cloudinary.",
        "Added geolocation with Nominatim and distance-based matching.",
        "Built the chat interface.",
        "Did the final bug-fixing pass before the defense.",
      ],
      challenges: [
        "A photo-deletion bug went through 4 layers, from frontend to backend. I traced it layer by layer until it was fixed.",
        "Ran a manual PostgreSQL schema migration to fix the data model late in the project.",
      ],
      learned: [
        "How data flows through a full stack, from database to UI.",
        "How to split work in a team and communicate decisions clearly.",
      ],
      repoUrl: "https://github.com/aleksander-israel-dev/vibely-for-finding-friends-app",
      demoUrl: "",
    },
    {
      slug: "itinerary-prettifier",
      title: "Itinerary Prettifier",
      tagline: "Java command-line tool that turns raw flight itineraries into readable text.",
      status: "Completed",
      year: "2026",
      team: "Solo",
      stack: ["Java", "CLI"],
      overview:
        "A command-line tool written in Java. Taking raw data from flights and creating readable text.",
      myPart: ["A command line tool, which reads a text-based itinerary from a file (input), processes the text to make it customer-friendly, and writes the result to a new file (output)."],
      repoUrl: "https://github.com/aleksander-israel-dev/data-readability",
    },
    {
      slug: "info-screens",
      title: "info-screens",
      tagline: "Group project - Real time info screens for a race track",
      status: "Completed",
      year: "2026",
      team: "Team of 3.",
      stack: ["Express", "JavaScript", "Socket IO", "React19/Next 16", "TailwindCss", "DaisyUI"],
      overview:
        "",
      myPart: ["Page creation, components creation, bug fixing to name a few."],
      repoUrl: "https://github.com/aleksander-israel-dev/Info-Screens.git",
    },
    {
      slug: "web-game",
      title: "Multiplayer Web Game",
      tagline: "A multiplayer browser game. Work in progress.",
      status: "In progress",
      year: "2026",
      team: "Team of 2.",
      stack: ["Typescript, NodeJS"],
      overview: "Bugs come in waves where you need to take care of them and destroy to score points, multiplaying up to 4 people at the same time via server.",
      myPart: ["Work is distributed 50%/50%. Both of teammates work on server and client side."],
      repoUrl: "",
    },
  ],

  // Contact buttons. Leave url as "" to hide a button.
  links: [
    { type: "email", label: "Email", url: "mailto:aleksander.ai.israel@gmail.com" },
    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/aleksander-israel/" }, 
    { type: "github", label: "GitHub", url: "https://github.com/aleksander-israel-dev" }, 
    { type: "phone", label: "Phone", url: "+372 56614191" },
    { type: "cv", label: "Download CV", url: "" }, // TODO: put cv.pdf in /public and write "/cv.pdf"
  ],

  contactText:
    "Looking for a junior developer or a motivated intern? I'd be happy to talk. Messages in English, Estonian or Russian are welcome.",
};
