// Single source of truth for Somrat Nath's portfolio content.
// Keep private details (exact DOB, phone number, home address) out of this file.
export const siteData = {
  name: "Somrat Nath",
  age: 18,
  location: "Sribhumi (Karimganj), Assam, India",
  roleLabel: "BCA student",
  affiliation: "Karimganj College (affiliated to Assam University)",
  targetTrack: "Cybersecurity",
  tagline: "Dissecting systems from first principles on the path to cybersecurity.",
  photo: {
    src: "/images/somrat-avatar.png",
    alt: "Portrait of Somrat Nath in a dark suit"
  },
  github: {
    username: "somratnath455-glitch",
    url: "https://github.com/somratnath455-glitch"
  },
  email: "somratnath455@gmail.com",
  linkedin: "https://www.linkedin.com/in/somrat-nath-1083a5392",
  krcGroup: {
    role: "Member, KRC Dev Group",
    url: "https://krcdevs.cv"
  },
  resume: {
    enabled: true,
    label: "CV / Resume (PDF soon)",
    href: "/resume.pdf"
  },
  bio:
    "I'm Somrat, an 18-year-old BCA student from Sribhumi (Karimganj), Assam. My interest in computing started in Class 12 when I chose IT, and it has stayed locked on understanding why systems behave the way they do. I work with HTML5, CSS, C, and Python, am learning JavaScript and Tailwind CSS, and plan to study Java and new technologies on my way into cybersecurity.",
  languages: ["Bengali", "Hindi", "Basic English"],
  hobbyNote: "Understanding how new technology algorithms work and watching fact-based videos.",
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
    { href: "/education", label: "Education & Experience" },
    { href: "/contact", label: "Contact" }
  ],
  aboutCards: [
    {
      title: "Origin in Class 12 IT",
      summary: "Where structured computing first pulled me in.",
      details: "Taking IT in Class 12 turned casual curiosity into deliberate study of programming languages and system behaviour."
    },
    {
      title: "Algorithm & Fact Mindset",
      summary: "Reading mechanics before copying patterns.",
      details: "Outside coursework, I spend time breaking down how algorithms work and watching fact-focused explainers rather than fiction."
    },
    {
      title: "Restless Drive",
      summary: "Idle time pushes me to learn the next layer.",
      details: "Knowing how much ground exists between basics and security engineering keeps me moving steadily."
    }
  ],
  skills: {
    core: [
      { title: "HTML5", summary: "Semantic document structure & accessibility.", details: "Clean landmarks, forms, and predictable DOM layout." },
      { title: "CSS", summary: "Responsive layouts, grid, and motion.", details: "Focus on transform/opacity animations and reduced-motion fallbacks." },
      { title: "C", summary: "Low-level logic & memory fundamentals.", details: "Pointers, control flow, and close-to-hardware thinking useful for security." },
      { title: "Python", summary: "Scripting & problem solving.", details: "Automating small checks and inspecting data structures." }
    ],
    learning: [
      { title: "JavaScript (ES6+)", summary: "Client interactivity & DOM state.", details: "Modules, async flows, and defensive event handling." },
      { title: "Tailwind CSS 3.4", summary: "Utility-first dark UI systems.", details: "Consistent spacing, contrast tokens, and responsive grids." }
    ],
    future: [
      { title: "Java", summary: "Planned object-oriented foundation.", details: "Upcoming language goal for broader software and security literacy." },
      { title: "Cybersecurity", summary: "Primary career direction.", details: "Threat awareness, secure coding habits, and defensive architecture." }
    ]
  },
  projects: [],
  education: [
    {
      title: "BCA student — Karimganj College",
      summary: "Affiliated to Assam University.",
      details: "Undergraduate computing degree building foundations in programming, math, and systems."
    },
    {
      title: "Higher Secondary — Narayan Nath Higher Secondary School",
      summary: "Senior secondary foundation.",
      details: "Completed Higher Secondary studies where IT sparked deeper programming interest."
    },
    {
      title: "Class 10 — Dhupanpur Tribal High School",
      summary: "Secondary schooling in Sribhumi (Karimganj).",
      details: "Early academic discipline and foundational study habits."
    }
  ],
  experience: [
    {
      title: "Member, KRC Dev Group",
      summary: "Collaborative developer group (krcdevs.cv).",
      details: "Participating in group engineering standards, code reviews, and portfolio readiness."
    }
  ]
};
