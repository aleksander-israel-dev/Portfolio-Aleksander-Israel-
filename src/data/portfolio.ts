import type { Portfolio } from "./types";

export const portfolio: Portfolio = {
  name: "Aleksander Israel",
  nickname: "Sasha",
  role: "Backend developer",
  location: "Tallinn, Estonia",
  availability:
    "Open to a paid internship or a developer role. Part-time now (about 50 h/month), full-time after a one-month notice period.",

  // Put a photo in the /public folder (for example me.jpg) and write "/me.jpg" here.
  photo: "/me.jpg",

  // Handwritten line in the about_me.txt window at the top.
  heroLine:
    "At Elisa, the chaos of hundreds of thousands of customer contacts met the order in the hands of programmers. That's the high I'm after.",

  motto: "If you don't try, then you never know.",

  // About section. One string = one paragraph. Your own words.
  story: [
    "I like complex systems, and people are complex too. I always loved food and talking to people, so trying myself in service, kitchens and restaurants was the easy choice. But restaurants can have too much chaos. I love order. I love clean systems, when all the cogs run in the right order. Working metal and physics with your own hands is exciting, but in the end mechanical engineering didn't strike a spark.",
    "Then I got the chance to work at Elisa as a consultant, and pretty fast I was picked up into the office to oversee processes and service, and to work with big amounts of data. That's where the chaos of hundreds of thousands of customer contacts in SQL lines met the peace and order in the hands of programmers. The way they brought that data into order made my eyes light up.",
    "I love creating something from nothing. It's the same way I cook: I don't know exactly what the outcome will be, but I know the customer (or me) will enjoy it. The process is the pleasure. That's what I want to do on the backend: create order, so the data or the program is comfortable for others to use.",
  ],

  // Small "Outside code" box in About.
  outsideCode: [
    "I'm a happily married man with a newborn daughter. Every free minute goes into providing for them, taking care of them, working, or learning programming.",
    "I'd love to say I work out, but I have one dumbbell at home, and with this schedule it's not getting lifted. Hahaha.",
  ],

  // Keep 2–4 of them.
  highlights: [
    { value: "20-56%", label: "fewer repeat contacts after Annika chatbot fixes at Elisa (by topic)" },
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
      skills: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Also used in projects",
      skills: ["Node.js", "Express", "Socket.IO"],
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
      role: "Cook",
      place: "Aroma Restaurant",
      period: "Nov 2024 - Dec 2025",
      points: [
        "Prepared and served food in a fast-paced kitchen, working as part of a team under time pressure.",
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
        "Worked on site as an engineer: supervised workers, planned where materials go and how they get to the work area, and calculated work hours to save time on site.",
        "Coursework: Applied Mathematics, Systems Design.",
      ],
    },
  ],

  // Projects. Each one gets a card on the home page AND its own page
  // at /projects/<slug>. To add a project, copy a whole { ... } block.
  projects: [
    {
      slug: "vibely",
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
        "As much as I love cooking, cookies in authentication made me hate the sweet treat. My teammate's comments, talking it through, how the frontend talked to the backend: nothing made sense. Then I fell asleep, woke up wide-eyed, went back to the computer and saw it: two cookies. One is short-lived and dies fast. The other is stored for a week, so the user doesn't have to log in again. It was hard, and it probably still is, since I've only done it once.",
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
        "A Java command-line tool that reads a raw flight itinerary from a text file, turns it into customer-friendly text, and writes the result to a new file.",
      myPart: [
        "Built the whole tool solo: reading the input file, cleaning and formatting the itinerary text, and writing the result to a new file.",
      ],
      repoUrl: "https://github.com/aleksander-israel-dev/data-readability",
    },
    {
      slug: "info-screens",
      title: "Info Screens",
      tagline: "Real-time info screens for a race track. Group project.",
      status: "Completed",
      year: "2026",
      team: "Team of 3",
      stack: ["JavaScript", "Express", "Socket.IO", "React 19", "Next.js 16", "Tailwind CSS", "DaisyUI"],
      overview:
        "Real-time screens for a race track: a leaderboard with a race timer, a next-race screen, and a control panel with different access levels for staff. Every screen updates live through Socket.IO.",
      myPart: [
        "Built the leaderboard page.",
        "Made reusable components shared across pages: tables, the timer and sorting logic.",
        "Fixed type-mismatch bugs.",
      ],
      repoUrl: "https://github.com/aleksander-israel-dev/Info-Screens",
    },
    {
      slug: "web-game",
      title: "Multiplayer Web Game",
      tagline: "A multiplayer browser game for up to 4 players. Work in progress.",
      status: "In progress",
      year: "2026",
      team: "Team of 2",
      stack: ["TypeScript", "Node.js"],
      overview:
        "A multiplayer browser game for up to 4 players. Bugs attack in waves, and players destroy them to score points. Everyone plays together through a shared game server.",
      myPart: ["We split the work 50/50, and both of us work on the server and the client."],
      repoUrl: "",
    },
  ],

  // Contact buttons. Leave url as "" to hide a button.
  links: [
    { type: "email", label: "Email", url: "mailto:aleksander.ai.israel@gmail.com" },
    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/aleksander-israel/" },
    { type: "github", label: "GitHub", url: "https://github.com/aleksander-israel-dev" },
    { type: "phone", label: "+372 5661 4191", url: "tel:+37256614191" },,
    { type: "cv", label: "Download CV", url: "" },
  ],

  // Contact window (new_message.eml)
  contactEmail: "aleksander.ai.israel@gmail.com",
  contactSubject: "Developer role at ",
  contactText:
    "Looking for a developer who likes order? Write me in English, Estonian or Russian.",
};
