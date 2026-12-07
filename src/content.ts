/**
 * All site content lives here. Edit this file, not the components.
 * Everything below comes from Tanaka's Notion portfolio, his GitHub, and the
 * DriveBase login page. Nothing is invented. Add more only when it is true.
 */

export const profile = {
  name: "Tanaka Makaya",
  firstName: "Tanaka",
  lastName: "Makaya",
  initials: "TM",
  role: "Full-stack developer",
  location: "South Africa",
  timezone: "SAST, UTC+2",
  email: "tk.kayas44@gmail.com",
  github: "https://github.com/TanakaMakaya",
  linkedin: "https://linkedin.com/in/tanaka-makaya-bb5b0b127/",
  // The CV lives in /public. Replace the PDF there to update it.
  cvUrl: "/Tanaka-Makaya-CV.pdf",
  // From the CV. Empty hides it.
  yearsExperience: "4+ years",
  description:
    "Full-stack developer and team lead with 4+ years of experience in Angular, TypeScript, Python, Django and Next.js. Open to remote roles worldwide.",
};

export type Project = {
  slug: string;
  name: string;
  year?: string;
  status?: string;
  role: string;
  summary: string;
  overview: string;
  built: string[];
  stack: string[];
  live?: { label: string; href: string };
  code?: { label: string; href: string };
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown instead of a screenshot when the site is offline. */
  note?: string;
};

export const featured: Project[] = [
  {
    slug: "drivebase",
    name: "DriveBase",
    year: "Now",
    status: "In active development",
    role: "Full-stack developer",
    summary:
      "Fleet management for companies. Track costs, documents and drivers for a whole fleet in one place, with an app that keeps working offline and syncs when the connection returns.",
    overview:
      "A company signs up, then manages its fleet from one dashboard: costs, documents and drivers. The app keeps working without a connection and syncs when the user is back online.",
    built: [
      "Frontend in Angular and TypeScript, backend in Django and Python.",
      "Company accounts with email and password sign-in, plus Google sign-in.",
      "Tracking for fleet costs, documents and drivers.",
      "Offline use that syncs when the connection returns.",
      "Frontend hosted on Cloudflare Workers.",
    ],
    stack: ["Angular", "TypeScript", "Django", "Python", "Cloudflare Workers"],
    live: {
      label: "Open the live app",
      href: "https://drivebase.tk-kayas44.workers.dev/login",
    },
    code: {
      label: "View the code",
      href: "https://github.com/TanakaMakaya/driveBase",
    },
    image: {
      src: "/projects/drivebase.png",
      alt: "The DriveBase sign-in screen on a dark background with the headline Every truck. Every service. One place.",
      width: 1200,
      height: 675,
    },
  },
  {
    slug: "autocare",
    name: "Autocare",
    status: "Mobile app",
    role: "Developer",
    summary:
      "A mobile app for vehicle owners and fleet managers to log services and track maintenance, repairs, costs, documents and renewal dates.",
    overview:
      "Autocare keeps a vehicle's whole service history in one place. The first screen invites you to log oil changes, brakes, tyres and repairs, and you can sign in or create an account from there.",
    built: [
      "A mobile app with sign-in and account creation.",
      "Logging for oil changes, brakes, tyres and repairs.",
      "Tracking for service history, costs, documents and renewal dates.",
    ],
    stack: [],
    code: {
      label: "View the code",
      href: "https://github.com/TanakaMakaya/Autocare",
    },
    image: {
      src: "/projects/autocare.jpg",
      alt: "The Autocare mobile app welcome screen over a dark photo of a car, with the headline Track every service and Sign in and Create Account buttons.",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "to-nations-tours",
    name: "To Nations Tours",
    year: "October 2025",
    status: "Live, maintained by me",
    role: "Designer and developer, end to end",
    summary:
      "A tourism website for journeys across South Africa, Zimbabwe, Botswana, Lesotho and Eswatini, with online booking and enquiries.",
    overview:
      "I designed and built the whole site, from concept to deployment, and I keep it updated. Visitors browse destinations and journeys, read the Travel Journal, and send a booking enquiry that reaches the business by email.",
    built: [
      "Responsive interface in Next.js, TypeScript and Tailwind CSS.",
      "Destination and journey pages for five countries.",
      "Booking and enquiry system with email notifications through Resend.",
      "Payload, a headless CMS, for managing site content.",
      "A Travel Journal for destination guides and travel tips, written for search.",
      "Image optimisation, lazy loading and Vercel Speed Insights.",
      "Custom domain, DNS records, SSL and deployment on Vercel.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Payload CMS",
      "Resend",
      "Cloudinary",
      "Vercel",
      "Figma",
    ],
    live: { label: "Visit the site", href: "https://www.tonationstours.com" },
    code: {
      label: "View the code",
      href: "https://github.com/TanakaMakaya/to-nations-tours",
    },
    image: {
      src: "/projects/to-nations-tours.jpg",
      alt: "The To Nations Tours home page: a waterfall gorge behind the headline Explore Southern Africa Like Never Before.",
      width: 1456,
      height: 840,
    },
  },
  {
    slug: "external-peace-funerals",
    name: "External Peace Funerals",
    year: "August 2025",
    status: "Offline for now, returning soon",
    role: "Designer and developer, end to end",
    summary:
      "A website for a funeral services business, designed and built from scratch, including hosting and deployment.",
    overview:
      "I designed and built the full website, set up the hosting and deployment, and maintain it. It is offline for now while hosting is renewed, and it will be back.",
    built: [
      "Designed the layout and branding in Figma.",
      "Built the full site in WordPress with Elementor.",
      "Set up hosting and deployment, and maintain the site.",
    ],
    stack: ["WordPress", "Elementor", "Figma"],
    note: "This site is offline while hosting is renewed. It will return, and I will add a screenshot and the link then.",
  },
  {
    slug: "creative-garden-shaper",
    name: "Creative Garden Shaper",
    year: "May 2025",
    status: "Live, handed over to the client",
    role: "Designer and developer, end to end",
    summary:
      "A WordPress website for a garden services business, with a clean, modern homepage focused on visual branding.",
    overview:
      "I designed and built the site from scratch in WordPress and delivered a homepage built around the brand. I handed the finished project over to the client. The homepage design is my original work, and the client has since changed other sections.",
    built: [
      "Designed the layout and visual branding in Figma.",
      "Built the site from scratch in WordPress with Elementor.",
      "Delivered a clean, modern homepage focused on visual branding.",
      "Handed the finished site over to the client.",
    ],
    stack: ["WordPress", "Elementor", "Figma"],
    live: {
      label: "Visit the site",
      href: "https://creativegardenshaper.co.za",
    },
    image: {
      src: "/projects/creative-garden-shaper.jpg",
      alt: "The Creative Garden Shaper home page: gardeners working beside a truck, with the headline We help you improve your garden's appearance.",
      width: 1280,
      height: 720,
    },
  },
];

/** The three portrait tiles at the top of the home page. */
export const heroTiles = [
  {
    src: "/projects/hero-tours.jpg",
    alt: "To Nations Tours home page with a waterfall gorge and the headline Explore Southern Africa.",
  },
  {
    src: "/projects/hero-drivebase.jpg",
    alt: "DriveBase sign-in screen with the DriveBase logo and the headline Every truck. Every service. One place.",
  },
  {
    src: "/projects/hero-autocare.jpg",
    alt: "Autocare mobile app welcome screen with the headline Track every service.",
  },
];

export const marqueeItems = [
  "Next.js",
  "React",
  "Angular",
  "TypeScript",
  "Tailwind CSS",
  "Django",
  "Python",
  "Payload CMS",
  "Figma",
  "WordPress",
  "Vercel",
  "Cloudflare",
  "Git",
];

export type WorkRow = {
  name: string;
  text: string;
  stack?: string;
  href?: string;
  note?: string;
};

export const moreWork: { title: string; rows: WorkRow[] }[] = [
  {
    title: "More software",
    rows: [
      {
        name: "Autograder dashboard",
        text: "Internal grading dashboard for educators and learners. I work on the frontend.",
        stack: "React, Tailwind CSS, Python",
        note: "Private repository. I'm happy to walk through it in an interview.",
      },
      {
        name: "Code-Autograder",
        text: "The first version of the autograder.",
        stack: "Python",
        href: "https://github.com/TanakaMakaya/Code-Autograder",
      },
      {
        name: "taskApp",
        text: "A task management app.",
        stack: "TypeScript",
        href: "https://github.com/TanakaMakaya/taskApp",
      },
      {
        name: "Tempo Music School",
        text: "A website for a music school.",
        stack: "TypeScript",
        href: "https://github.com/TanakaMakaya/Tempo-Music-school",
      },
    ],
  },
  {
    title: "Client websites",
    rows: [
      {
        name: "Graphic Island",
        text: "Designed the homepage layout and branding, working with the wider site team.",
        stack: "Figma, Photoshop, WordPress",
      },
    ],
  },
  {
    title: "Design",
    rows: [
      {
        name: "Trustrade",
        text: "Wireframes for a marketplace that connects verified wholesalers with buyers.",
        stack: "Figma",
      },
      {
        name: "LocalConnect SA",
        text: "Mobile app screens and a clickable prototype for finding local businesses.",
        stack: "Figma",
      },
    ],
  },
];

export const aboutStats = [
  { value: "4+", label: "Years of experience" },
  { value: "3", label: "Sites built end to end" },
  { value: "2", label: "Apps in progress" },
];

export const skillGroups: {
  title: string;
  rows: { skill: string; usedIn?: string }[];
}[] = [
  {
    title: "Front end",
    rows: [
      { skill: "Angular", usedIn: "DriveBase, Juuro" },
      { skill: "Next.js", usedIn: "To Nations Tours" },
      { skill: "React", usedIn: "Autograder dashboard at Shaper" },
      { skill: "TypeScript", usedIn: "DriveBase, To Nations Tours" },
      { skill: "Tailwind CSS", usedIn: "To Nations Tours, Autograder dashboard" },
    ],
  },
  {
    title: "Back end and data",
    rows: [
      { skill: "Django and Python", usedIn: "DriveBase" },
      { skill: "Payload CMS", usedIn: "To Nations Tours" },
      { skill: "PostgreSQL, Supabase" },
      { skill: "Java, Spring Boot" },
    ],
  },
  {
    title: "Cloud and shipping",
    rows: [
      { skill: "AWS: S3, EC2, IAM, CloudFormation", usedIn: "Certified, Cloud Practitioner 2024" },
      { skill: "Vercel", usedIn: "To Nations Tours" },
      { skill: "Cloudflare Workers", usedIn: "DriveBase" },
      { skill: "Git and GitHub", usedIn: "All projects" },
    ],
  },
  {
    title: "Design and CMS",
    rows: [
      { skill: "Figma", usedIn: "Client sites, Trustrade, LocalConnect SA" },
      { skill: "WordPress, Elementor, WooCommerce", usedIn: "Client sites, Juuro" },
      { skill: "Photoshop, Webflow" },
    ],
  },
  {
    title: "Leading and teaching",
    rows: [
      { skill: "Mentoring and technical training", usedIn: "Shaper" },
      { skill: "Agile and Scrum", usedIn: "Shaper" },
      { skill: "Code review", usedIn: "Shaper" },
    ],
  },
];

export const alsoWorkedWith =
  "Express, Netlify and Render, plus IT support work: hardware and software troubleshooting and system setup.";

/** Projects by date, in the order you shipped them. */
export const timeline: {
  period: string;
  title: string;
  text: string;
  slug?: string;
}[] = [
  { period: "May 2025", title: "Creative Garden Shaper", text: "WordPress site for a garden services business.", slug: "creative-garden-shaper" },
  { period: "August 2025", title: "External Peace Funerals", text: "WordPress site for a funeral services business.", slug: "external-peace-funerals" },
  { period: "October 2025", title: "To Nations Tours", text: "Next.js and Payload CMS tourism site.", slug: "to-nations-tours" },
  { period: "Now", title: "DriveBase", text: "Fleet management app in Angular and Django.", slug: "drivebase" },
];

export const experience: {
  role: string;
  company: string;
  period: string;
  points: string[];
}[] = [
  {
    role: "Full Stack Team Lead",
    company: "Shaper, Johannesburg",
    period: "April 2025 to now",
    points: [
      "Lead and mentor a team of junior developers through full stack projects and technical training.",
      "Teach weekly lessons in JavaScript, Angular, SQL, Git and GitHub, Figma and Java.",
      "Built an internal React autograder that evaluates trainee code submissions.",
      "Create and manage course content on the Moodle learning platform.",
      "Run code reviews and guide project planning with Agile practices.",
    ],
  },
  {
    role: "Co-founder and Web Developer (part time)",
    company: "Juuro, Johannesburg",
    period: "2022 to 2026",
    points: [
      "Started the company with two other developers. I mainly built front ends and WordPress sites for clients.",
      "Built responsive web apps with HTML, CSS, JavaScript, TypeScript and Angular.",
      "Designed prototypes and wireframes in Figma and built them as front ends.",
      "Built and maintained WordPress ecommerce sites with Elementor and WooCommerce.",
      "Managed hosting, deployment and server setup for client projects.",
    ],
  },
  {
    role: "Recruitment Administrator and Scrum Master",
    company: "Shaper, Johannesburg",
    period: "2022 to 2025",
    points: [
      "Ran recruitment and interview pipelines for full stack learnership programmes.",
      "Facilitated stand-ups, sprint planning and retrospectives.",
    ],
  },
  {
    role: "Paralegal and Legal Administrator",
    company: "Sowiso Consultants, Alberton",
    period: "2016 to 2022",
    points: [
      "Prepared and proofread legal documents and managed records and administration.",
      "Coordinated office operations and compliance documentation.",
    ],
  },
];

export const education: { title: string; where: string; when: string }[] = [
  { title: "BSc, Computer Science", where: "University of the People", when: "In progress, expected 2027" },
  { title: "Associate Degree, Computer Science", where: "University of the People", when: "Completed 2025" },
  { title: "Backend Web Development", where: "ALX", when: "2025" },
  { title: "Cloud Computing", where: "ALX", when: "2024" },
  { title: "Paralegal Practitioner", where: "University of Cape Town", when: "2022" },
];

export const certifications: { title: string; when: string }[] = [
  { title: "AWS Cloud Practitioner", when: "2024" },
  { title: "Salesforce Associate", when: "2025" },
  { title: "LinkedIn Project Management Foundations", when: "2025" },
  { title: "Udemy Full Stack Developer", when: "2023" },
];
