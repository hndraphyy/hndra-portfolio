interface Skill {
  name: string;
  icon: string;
}

interface Experience {
  name: string;
  date: string;
  desc: Desc[];
}

interface Education {
  name: string;
  date: string;
  desc: Desc[];
}

interface Desc {
  content: string;
}

export interface AboutContent {
  description: string;
  skills: Skill[];
  experiences: Experience[];
  educations: Education[];
  goals: string;
}

export const aboutContent: AboutContent = {
  description: `
    Frontend Engineer focused on building maintainable, responsive web applications with Next.js, React, and TypeScript. Experienced in feature-based component architecture, REST API integration, and translating Figma designs into predictable UI states across multi-role dashboards and POS systems.

    Adaptable across stacks—from Laravel Blade and SASS to modern React/Next.js and Vue ecosystems—and comfortable collaborating with backend and QA teams to ship clean, production-ready interfaces.
  `,
  skills: [
    { name: "HTML", icon: "/assets/images/svg/tech/html.svg" },
    { name: "CSS", icon: "/assets/images/svg/tech/css.svg" },
    { name: "JavaScript", icon: "/assets/images/svg/tech/js.svg" },
    { name: "TypeScript", icon: "/assets/images/svg/tech/ts.svg" },
    { name: "React", icon: "/assets/images/svg/tech/react.svg" },
    { name: "Vue.js", icon: "/assets/images/svg/tech/vue.svg" },
    { name: "SASS", icon: "/assets/images/svg/tech/sass.svg" },
    { name: "TailwindCSS", icon: "/assets/images/svg/tech/tailwind.svg" },
    { name: "UnoCSS", icon: "/assets/images/svg/tech/unocss.svg" },
    { name: "Next.js", icon: "/assets/images/svg/tech/next.svg" },
  ],
  experiences: [
    {
      name: "KOVATEKNO, Kediri | Frontend Engineer",
      date: "May 2025 – Dec 2025",
      desc: [
        {
          content: `UI Architecture & State Management: Architected modular, reusable component systems and separated feature-based logic from routing layers using Next.js and TypeScript across multi-role dashboards and landing pages.`,
        },
        {
          content: `Core Product & POS Development: Built and maintained data-dense interfaces for a wholesale Point-of-Sale (POS) system, focusing on responsive layouts, predictable UI states, and clean rendering across viewports.`,
        },
        {
          content: `API Integration & Cross-Functional Delivery: Collaborated with backend developers and QA to integrate REST APIs, handle edge cases (loading, empty, and error states), debug layout/runtime issues, and ship iterative UI fixes.`,
        },
      ],
    },
    {
      name: "ORDOAPPS, Surabaya | Frontend Developer Intern",
      date: "Jul 2024 - Nov 2024",
      desc: [
        {
          content: `Production UI Implementation: Translated Figma designs into maintainable Laravel Blade templates and UI components for client projects, handling layout refinements and bug fixes.`,
        },
        {
          content: `Debugging & Quality Iteration: Partnered with senior developers and QA to resolve UI regressions, standardize component behavior, and improve usability across releases.`,
        },
      ],
    },
  ],
  educations: [
    {
      name: "SMK Negeri 1 Kediri | Computer and Network Engineering",
      date: "Jul 2022 - May 2025",
      desc: [
        {
          content: `Built self-directed frontend projects in React, Next.js, TypeScript, and Tailwind CSS alongside active repository work and live demos.`,
        },
        {
          content: `Established core networking foundations, including MikroTik configuration, diagnostics, and hardware maintenance.`,
        },
        {
          content: `Served as Secretary in SKI, coordinating documentation and organizational workflows.`,
        },
      ],
    },
  ],
  goals: `
    Focused on deepening frontend architecture, accessible UX, and purposeful motion with Framer Motion while shipping reliable multi-role interfaces.

    In parallel, expanding practical backend and API literacy—plus selective desktop/mobile experimentation—to make stronger end-to-end engineering trade-offs.
  `,
};
