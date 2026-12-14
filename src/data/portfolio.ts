// ─────────────────────────────────────────────────────────────────────────────
// ALL editable content for this portfolio lives in THIS file.
// To update anything on the site, edit this file, commit, and push —
// Vercel redeploys automatically. No content is hardcoded in components
// (except layout labels such as section headings and button text).
//
// NOTE: skill levels below are PLACEHOLDERS. Daniyal has not verified them
// yet — confirm / change them here before treating them as final.
// ─────────────────────────────────────────────────────────────────────────────

export const portfolio = {
  name: "Daniyal Abdullah",
  initials: "DA",
  title: "Full Stack Developer",
  location: "Lahore, Pakistan",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Freelancer",
  ],
  linkedin: "https://linkedin.com/in/daniyal-abdullah",
  linkedinLabel: "linkedin.com/in/daniyal-abdullah",
  phone: "0323 8846014",
  phoneHref: "tel:+923238846014",
  whatsapp:
    "https://wa.me/923238846014?text=Hello%20Daniyal%2C%20I%20saw%20your%20portfolio%20and%20I%20want%20to%20discuss%20a%20project%20with%20you.",
  // Formspree endpoint (https://formspree.io/f/xxxxxxxx) — paste the form ID
  // here after creating the form; empty = form shows the interim note.
  formspreeEndpoint: "",

  summary:
    "Full Stack Developer with 1+ year of professional frontend experience and hands-on MERN stack project development. Skilled in React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, Redux Toolkit, Tailwind CSS, REST APIs, and JWT authentication. Experienced in responsive UI development, API integration, CRUD workflows, and building end-to-end web applications.",

  about: {
    intro:
      "I'm a Full Stack Developer and Freelancer based in Lahore, Pakistan, currently working as a Frontend Developer at Xeven Solutions. I build responsive, end-to-end web applications with the MERN stack — from clean React interfaces to REST APIs and MongoDB-backed workflows.",
    details: [
      { label: "Location", value: "Lahore, Pakistan" },
      { label: "Degree", value: "BS Computer Science (in progress)" },
      { label: "Role", value: "Frontend Developer at Xeven Solutions" },
      { label: "Freelance", value: "Available" },
      { label: "LinkedIn", value: "linkedin.com/in/daniyal-abdullah", href: "https://linkedin.com/in/daniyal-abdullah" },
    ],
  },

  // Skill levels are placeholders — to be confirmed by Daniyal.
  skills: [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "JavaScript ES6+", level: 88 },
    { name: "Node.js", level: 82 },
    { name: "Express.js", level: 82 },
    { name: "MongoDB", level: 80 },
    { name: "Redux Toolkit", level: 85 },
    { name: "Tailwind CSS", level: 90 },
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "Bootstrap", level: 80 },
    { name: "REST APIs", level: 85 },
    { name: "JWT", level: 80 },
    { name: "Git/GitHub", level: 85 },
  ],
  tools: [
    "Git",
    "GitHub",
    "Bitbucket",
    "Postman",
    "Axios",
    "Mongoose",
    "CRUD",
    "Responsive Design",
  ],

  experience: [
    {
      role: "Frontend Developer",
      company: "Xeven Solutions",
      period: "Jan 2025 – Present",
      type: "Full-time",
      description:
        "Developed responsive React.js interfaces, integrated REST APIs, and built reusable UI components for web applications. Collaborated with backend developers and contributed to task-management features, attachment handling, and application workflows.",
    },
  ],

  education: [
    {
      degree: "BS Computer Science",
      school: "Superior University, Lahore",
      period: "2023 – Present",
      description: "Bachelor of Science in Computer Science, currently in progress.",
    },
    {
      degree: "Intermediate in Pre-Engineering",
      school: "Govt. College of Township, Lahore",
      period: "2022 – 2024",
      description: "Intermediate (Pre-Engineering).",
    },
  ],

  projects: [
    {
      title: "Glow Box – E-Commerce Website",
      category: "Web" as const,
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "Tailwind CSS", "Cloudinary", "Axios"],
      description:
        "Built a full-stack e-commerce platform on the MERN stack with product listings, category filtering, cart state management, and a checkout summary. Created a responsive storefront with Redux Toolkit and Tailwind CSS, using Cloudinary for image uploads.",
    },
    {
      title: "Employee Management System",
      category: "Web" as const,
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
      description:
        "Built a full-stack employee CRUD application with pagination, employee profiles, image uploads, and responsive interfaces, integrating Express REST APIs with MongoDB.",
    },
    {
      title: "Smart Patient Management System",
      category: "App" as const,
      stack: ["React.js", "FastAPI", "PostgreSQL", "JWT"],
      description:
        "Built authentication, protected routes, patient management, and medical-record CRUD features with API integration and database-backed workflows.",
    },
  ],

  services: [
    {
      title: "Frontend Development",
      description:
        "Responsive React.js and Next.js interfaces built with reusable components, clean state management, and attention to detail.",
    },
    {
      title: "Full-Stack Web Apps",
      description:
        "End-to-end MERN stack applications — from the React frontend to Express APIs and MongoDB data models.",
    },
    {
      title: "REST API Development",
      description:
        "Express.js REST APIs with JWT authentication, CRUD workflows, and clean integration with frontend apps.",
    },
    {
      title: "Responsive UI Design",
      description:
        "Mobile-first layouts with Tailwind CSS and Bootstrap that look and work great on phones, tablets, and desktops.",
    },
    {
      title: "E-Commerce Development",
      description:
        "Online stores with product listings, category filtering, cart state, and checkout flows — as built for Glow Box.",
    },
    {
      title: "Admin Dashboards & CRUD Systems",
      description:
        "Dashboards and management systems with pagination, profiles, image uploads, and data workflows — as built for the Employee Management System.",
    },
  ],

  stats: [
    { value: 3, suffix: "", label: "Projects" },
    { value: 1, suffix: "+", label: "Years Experience" },
  ],
};

export type Portfolio = typeof portfolio;
