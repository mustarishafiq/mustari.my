import {
  Building2, ChartNoAxesCombined, Boxes, MessagesSquare, Calculator,
  UsersRound, Workflow, ServerCog, LayoutGrid, type LucideIcon,
} from "lucide-react";

// Optional labels for each category.
export type Contribution =
  | "Project Leadership"
  | "Project Management"
  | "Business Analysis"
  | "System Enhancement"
  | "Technical Implementation"
  | "DevOps & Deployment";

export type Category = {
  name: string;
  /** Describes the type of system in general, not a specific product. */
  summary: string;
  icon: LucideIcon;
  /** Shown on the page once filled in. */
  contributions: Contribution[];
};

export const categories: Category[] = [
  { name: "Enterprise Management & Administration", summary: "Systems that keep company administration and internal operations organised.", icon: Building2, contributions: [] },
  { name: "Sales, CRM & Marketing", summary: "Platforms for managing leads, customers, sales activity and campaigns.", icon: ChartNoAxesCombined, contributions: [] },
  { name: "Inventory, Warehouse & Fulfillment", summary: "Systems that follow stock from the warehouse to the customer.", icon: Boxes, contributions: [] },
  { name: "Customer Service & Communication", summary: "Tools for handling customer enquiries and team communication.", icon: MessagesSquare, contributions: [] },
  { name: "Finance, Accounting & Reporting", summary: "Systems that support financial records and management reporting.", icon: Calculator, contributions: [] },
  { name: "HR & Employee Management", summary: "Platforms for employee information and people processes.", icon: UsersRound, contributions: [] },
  { name: "AI, Automation & Integration", summary: "AI features, automated workflows and connections between systems.", icon: Workflow, contributions: [] },
  { name: "Infrastructure, DevOps & Security", summary: "The hosting, deployment and access foundations that systems run on.", icon: ServerCog, contributions: [] },
  { name: "Other Business Applications", summary: "Applications for needs that fall outside the categories above.", icon: LayoutGrid, contributions: [] },
];

// Weighbridge work for clients, beside the recording of DockNet. Keep client names out of it.
export const weighbridges = {
  title: "More than 50 weighbridges, for three clients",
  text: "I have handled weighbridge systems for three clients, with more than 50 weighbridges between them and equipment from several brands.",
  own: "DockNet is a weighbridge system of my own. Here it weighs one lorry in and out.",
};

// Anonymised. Keep system names, staff names and customer data out of it.
export const caseStudy = {
  title: "Getting answers from business systems in plain language",
  meta: "Case study, June to December 2026. In production.",
  question: "Which tasks are overdue, and which team owns them?",
  parts: [
    {
      name: "The problem",
      text: "Business information sat in separate systems. A report that crossed them could mean opening each one, or asking IT to pull the data together.",
    },
    {
      name: "What I built",
      text: "An integration layer on the Model Context Protocol (MCP), so AI assistants reach the systems through one entry point. Every system follows the same API standard. Access is set per person and per system, and requests are limited and logged.",
    },
    {
      name: "The result",
      text: "More than five systems are connected, and it works with more than one AI platform. Management has used it for reports built on real business data.",
    },
  ],
};
