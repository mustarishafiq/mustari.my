// Career timeline, newest first.
export type Role = {
  company: string;
  title: string;
  area?: string;
  period: string;
  points: string[];
};

export const career: Role[] = [
  {
    company: "EMZI Holding Sdn Bhd",
    title: "Senior IT Executive",
    period: "April 2026 to present",
    points: [
      "Lead and manage more than 20 deployed systems serving about 180 staff",
      "Developed internal systems for sales, inventory, marketing campaigns, HR and executive reporting with Laravel and React",
      "Maintain GitLab CI/CD pipelines across 20 projects, from testing to production deployment",
      "Connected internal systems to AI assistants through MCP, so business data can be queried in plain language",
      "Automated data syncing from marketplaces, ad platforms, point of sale and couriers",
      "Gather requirements and coordinate stakeholders across departments",
    ],
  },
  {
    company: "Fulkrum Interactive Technology Sdn Bhd",
    title: "Senior IT Consultant",
    area: "Project Management Office",
    period: "2025 to March 2026",
    points: [
      "Worked on four major client projects in metal manufacturing, local government and food supply",
      "Handled URS, UAT, PAT and training for clients and end users",
      "Wrote user manuals and technical documentation",
      "Tracked projects and tasks in Jira",
      "Provided client support and technical troubleshooting, and served as backup software developer",
    ],
  },
  {
    company: "EMZI Technologies Sdn Bhd",
    title: "Head of Department",
    area: "Business Strategy & Planning",
    period: "2024 to 2025",
    points: [
      "Reduced the departmental backlog from 40 to 11 within one month",
      "Designed and deployed AI-powered solutions using OpenAI GPT models",
      "Optimised workflows and the software development life cycle",
    ],
  },
  {
    company: "EMZI Technologies Sdn Bhd",
    title: "Head of Department",
    area: "Development & Operations",
    period: "2023 to 2024",
    points: [
      "Moved the team from Waterfall to a Hybrid methodology",
      "Introduced functional and software requirements documents (FRD and SRS)",
      "Ranked Top 2 across the whole company in performance evaluation",
    ],
  },
  {
    company: "EMZI Digital Sdn Bhd",
    title: "Manager",
    area: "Information Technology",
    period: "2021 to 2023",
    points: [
      "Restructured the IT team into specialised sections",
      "Led the IT team during major sales events",
      "Coordinated with Marketing and Sales",
    ],
  },
  {
    company: "EMZI Digital Sdn Bhd",
    title: "Software Developer",
    area: "Information Technology",
    period: "2020",
    points: [
      "Frontend and backend development",
      "Maintenance of an internal business system",
      "Manual testing, code review and support",
    ],
  },
  {
    company: "Vidatech Sdn Bhd",
    title: "Software Developer",
    area: "Information Technology",
    period: "2019 to 2020",
    points: [
      "E-commerce and payment gateway development",
      "Raspberry Pi and QR-based access control integration",
      "Arduino ventilator prototype during COVID-19",
    ],
  },
];

// Shown as numbers in the About section.
export const highlights = [
  { value: "20+", label: "deployed systems I lead" },
  { value: "~180", label: "staff they serve" },
  { value: "20", label: "CI/CD pipelines I maintain" },
  { value: "4 years", label: "from developer to Head of Department" },
];
