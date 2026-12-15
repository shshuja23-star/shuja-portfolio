/**
 * All the text and links on the site live here. Edit this file to make the
 * portfolio yours - no other file needs to change for normal updates.
 * Items marked TODO are things to fill in later.
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  role?: string; // what you did on it
  note?: string; // small extra line, e.g. "Not deployed yet"
  live?: string; // link to the running site
  code?: string; // link to the source code
  image?: string; // screenshot, e.g. "/projects/name.webp" (file goes in /public/projects)
  sample?: boolean; // true = placeholder, shows a "Sample" badge
}

export const profile = {
  name: "Shuja Ur Rehman",
  shortName: "Shuja",
  role: "Frontend Web Developer",
  headline: "I build React web apps for startups.",
  intro: "React.js and Tailwind CSS, with a focus on clean, premium-looking, responsive interfaces.",
  photo: "/shuja.jpg",
  location: "PECHS, Karachi, Pakistan",
  availability: "Open to freelance and remote work",
  // Karachi is UTC+5: the evening overlaps US morning hours.
  timezone: "Karachi (PKT, UTC+5) - evenings overlap with US working hours",
  about: [
    "Hello! I'm Shuja, a frontend developer from PECHS, Karachi, Pakistan.",
    "I code because I genuinely love coding and programming, and I enjoy building premium, great-looking websites and apps with modern libraries and frameworks.",
  ],
  problem: {
    title: "The problem I solve",
    body: "Many websites are old, don't work well on phones and tablets, have no real authentication, and have buttons and navbar links that aren't connected. I rebuild them as modern, responsive, properly wired apps with a professional look.",
  },
  principles: [
    { title: "Clean code", body: "Readable, structured and easy to extend." },
    { title: "Responsive by default", body: "Layouts that adapt from phones to wide screens." },
    { title: "Premium finish", body: "Polished, modern interfaces that feel professional." },
  ],
  credentials: [
    "Certified: Aptech (NAVTTC)",
    "Freelance work: Ali and Younus Jewelers, Karachi",
  ],
  email: "shshuja23@gmail.com",
  github: "https://github.com/shshuja23-star",
  linkedin: "https://www.linkedin.com/in/shuja-sherdil-57b235242/",
  youtube: "https://www.youtube.com/@CB-CraftedBytes25",
  // Visitors view your resume on the web page /resume.html (no download button).
  resume: "/resume.html",
  // TODO (optional): paste a Formspree / Getform endpoint URL to send messages straight to your inbox.
  // Leave empty and the form opens the visitor's email app instead.
  formEndpoint: "",
};

export const skills = [
  { name: "HTML", note: "Semantic, accessible markup" },
  { name: "CSS", note: "Styling, layouts and responsive design" },
  { name: "JavaScript", note: "Interactive, dynamic interfaces" },
  { name: "React JS", note: "Components and React Router" },
  { name: "Tailwind CSS", note: "Fast, consistent styling" },
  { name: "TypeScript", note: "Typed JSX / TSX components" },
  { name: "Three.js", note: "3D scenes with React Three Fiber" },
  { name: "GSAP ScrollTrigger", note: "Smooth scroll-driven animation" },
];

export const services = {
  items: ["SaaS apps", "Landing pages", "React apps", "Portfolio sites", "E-commerce sites"],
  note: "Built with React and Tailwind CSS. Pricing depends on the project, so contact me for a quote.",
};

export const projects: Project[] = [
  {
    id: "anamorph",
    title: "Anamorph SaaS App",
    description:
      "A SaaS app with a full sign-up and login flow, protected pages, a dashboard and billing, built to solve the billing-with-authentication problem.",
    role: "Designed and built the whole frontend, with a focus on problem solving and a complete authentication flow.",
    note: "Not deployed yet. Uses demo data; the source code is on GitHub.",
    tags: ["React", "TypeScript", "Tailwind"],
    code: "https://github.com/shshuja23-star/anamorph",
    image: "/projects/anamorph.webp",
  },
  {
    id: "calculator",
    title: "Calculator Web App",
    description:
      "Responsive calculator with a light/dark mode toggle and support for Indian and Western numeral systems, built with custom event handling and state management in vanilla JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    // TODO: add live: "https://..." and code: "https://github.com/..." links
  },
  {
    id: "portfolio",
    title: "3D Portfolio Website",
    description:
      "This site: a 3D scroll experience built with React, Three.js and GSAP, with a lightweight fallback for reduced motion and low-end devices.",
    tags: ["React", "Three.js", "Tailwind"],
    code: "https://github.com/shshuja23-star/shuja-portfolio",
    image: "/projects/portfolio.webp",
  },
];
