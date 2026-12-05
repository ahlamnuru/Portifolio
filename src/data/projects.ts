export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  codeurl: string;
  image?: string;
  featured?: boolean; // shown on the home page
  liveUrl?: string; // optional link to the running app
  highlights?: string[]; // optional bullet points on the detail page
};

export const projects: Project[] = [
  {
    id: "weather-now",
    title: "Weather Now",
    description: "A weather app that shows the weather for any city.",
    tech: ["HTML", "Tailwind", "JavaScript", "API"],
    codeurl: "https://github.com/ahlamnuru/Shiera-m2w4",
    image: "/images/weather-now.webp",
  },
  {
    id: "static-job-listings",
    title: "Static Job Listings",
    description:
      "A job listings page where you can filter jobs by role, level, languages and tools.",
    tech: ["HTML", "Tailwind", "Vite"],
    codeurl: "https://github.com/ahlamnuru/Static_job_listing",
    image: "/images/static-job-listings.webp",
  },
  {
    id: "notifications-page",
    title: "Notifications Page",
    description:
      "A notifications page where you can mark one or all notifications as read.",
    tech: ["HTML", "React", "Tailwind", "JavaScript"],
    codeurl: "https://github.com/ahlamnuru/notification-page",
    image: "/images/notifications-page.webp",
  },
  {
    id: "browser-extensions-manager",
    title: "Browser Extensions Manager",
    description:
      "A page to turn extensions on or off, filter them, remove them and switch between light and dark mode.",
    tech: ["HTML", "React", "Tailwind", "JavaScript"],
    codeurl: "https://github.com/ahlamnuru/Browser-Extension-Manager",
    image: "/images/browser-extensions-manager.webp",
  },
  {
    id: "newsletter-sign-up",
    title: "Newsletter Sign-up",
    description:
      "A newsletter form that checks the email and shows a success message.",
    tech: ["HTML", "React", "Tailwind", "JavaScript", "TypeScript"],
    codeurl: "https://github.com/ahlamnuru/newsletter-signup",
    image: "/images/newsletter-sign-up.webp",
  },
  {
    id: "advice-generator",
    title: "Advice Generator",
    description:
      "An app that shows a random piece of advice from the Advice Slip API.",
    tech: ["HTML", "React", "TypeScript", "Tailwind", "API"],
    codeurl: "https://github.com/ahlamnuru/Advice-generator",
    image: "/images/advice-generator.webp",
  },
  {
    id: "calculator-app",
    title: "Calculator App",
    description: "A calculator with three color themes.",
    tech: ["HTML", "React", "TypeScript", "Tailwind"],
    codeurl: "https://github.com/ahlamnuru/-Calculator-App",
    image: "/images/calculator-app.webp",
  },
  {
    id: "card-details-form",
    title: "Card Details Form",
    description:
      "A form that updates a card preview while you type and checks every input.",
    tech: ["HTML", "React", "TypeScript", "Tailwind"],
    codeurl: "https://github.com/ahlamnuru/card-detail-form",
    image: "/images/card-details-form.webp",
  },
  {
    id: "manage-landing-page",
    title: "Manage Landing Page",
    description:
      "A responsive landing page with a testimonials slider and a newsletter form.",
    tech: ["HTML", "React", "TypeScript", "Tailwind"],
    codeurl: "https://github.com/ahlamnuru/manage-landing-page",
    image: "/images/manage-landing-page.webp",
  },
  {
    id: "product-list-with-cart",
    title: "Product List with Cart",
    description:
      "A dessert shop where you can add items to a cart, change quantities and confirm an order.",
    tech: ["HTML", "React", "TypeScript", "Tailwind"],
    codeurl: "https://github.com/ahlamnuru/Product-list",
    image: "/images/product-list-with-cart.webp",
  },
  {
    id: "multi-step-form",
    featured: true,
    title: "Multi-Step Form",
    description:
      "A four-step subscription form with plans, add-ons and a summary.",
    tech: [
      "HTML",
      "React",
      "TypeScript",
      "Tailwind",
      "Context API",
      "useReducer",
    ],
    codeurl: "https://github.com/ahlamnuru/multi-step-form",
    image: "/images/multi-step-form.webp",
  },
  {
    id: "rest-countries",
    featured: true,
    title: "REST Countries",
    description:
      "An app to explore countries with search, a region filter, a detail page and a theme switcher.",
    tech: [
      "HTML",
      "React",
      "TypeScript",
      "Tailwind",
      "TanStack Query",
      "TanStack Router",
    ],
    codeurl:
      "https://github.com/ahlamnuru/REST-Countries-API-with-color-theme-switcher",
    image: "/images/rest-countries.webp",
  },
  {
    id: "help-desk",
    featured: true,
    title: "Help Desk",
    description:
      "A help desk application for managing and resolving customer issues.",
    tech: ["Node.js", "Express", "JavaScript"],
    codeurl: "https://github.com/ahlamnuru/Helpdesk-api",
    image: "/images/help-desk.webp",
  },
  {
    id: "ecommerce-product-page",
    title: "Ecommerce Product Page",
    description: "A responsive product page for an ecommerce website.",
    tech: [
      "HTML",
      "React",
      "TypeScript",
      "Tailwind",
      "Context API",
      "useReducer",
    ],
    codeurl: "https://github.com/ahlamnuru/ecommerce-product-page",
    image: "/images/ecommerce-product-page.webp",
  },
  {
    id: "clubhouse-verification",
    title: "Clubhouse Verification",
    description: "A verification system for Clubhouse.",
    tech: ["React", "TypeScript", "Tailwind", "Context API", "useReducer"],
    codeurl: "https://github.com/ahlamnuru/clubhouse-verification",
    image: "/images/clubhouse-verification.webp",
  },
  {
    id: "sale-management",
    title: "Sale Management",
    description: "A system for managing sales and inventory.",
    tech: ["HTML", "Tailwind", "JavaScript"],
    codeurl: "https://github.com/ahlamnuru/Sale-Management",
    image: "/images/sale-management.webp",
  },
  {
    id: "GYM Management System",
    featured: true,
    title: "Gym Management",
    description: "A gym management systme that track every action on the gym",
    tech: [
      "Node.js",
      "Express",
      "Mongodb",
      "node-cron",
      "Passport.js",
      "Nodemailer",
    ],
    codeurl: "https://github.com/abuki-dev/GHM.git",
    image: "/images/Gym-Membership-API-Dashboard",
  },
];
// Tools shown as filter buttons on the Projects page.
export const filterTech = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind",
  "HTML",
  "API",
  "Node.js",
  "Express",
  "Mongodb",
  "node-cron",
  "Passport.js",
  "Nodemailer",
];
