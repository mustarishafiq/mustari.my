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

/** My own product, so unlike the systems above it can be named and shown. */
export const product = {
  title: "Sahut, one inbox for every WhatsApp number and mailbox",
  meta: "My own product.",
  text: [
    "A shop with several WhatsApp numbers answers its customers from several phones, and messages get missed. Sahut brings the numbers and the email together, so the team sees who is waiting, who is answering and what was promised.",
    "It has a live view of every conversation, tickets, customer notes and reports, in Malay and English. Built with Laravel and React.",
  ],
  name: "Sahut",
  /** The page at /sahut. */
  lead: "One inbox for every WhatsApp number and mailbox a business has.",
  meaning: "Sahut is Malay for answering when someone calls.",
  screens: [
    { id: "today", name: "Start with who is waiting", text: "The first page lists the customers without an answer, longest wait first. Take one, and the team knows it is yours.", alt: "Today: six customers waiting for an answer, with how long each has waited" },
    { id: "inbox", name: "Answer from one place", text: "Every chat and email comes to the same inbox, and the reply goes out from the number the customer wrote to. The team can leave notes that the customer never sees.", alt: "The inbox: a conversation with a customer, with a team note between the messages" },
    { id: "live", name: "Watch it as it happens", text: "The live page shows each conversation moving, who is answering and whose wait is getting long. It can fill a screen on the office wall.", alt: "Live: a card for each conversation, with a clock for how long the customer has waited" },
    { id: "tickets", name: "Follow a problem to the end", text: "A complaint or a late delivery becomes a ticket with an owner and a priority. Rules can open one when a message has certain words.", alt: "Tickets, grouped by open, waiting and resolved" },
    { id: "customer", name: "Remember the customer", text: "Their number, address, notes, labels and past tickets sit together, so whoever answers knows the history.", alt: "A customer’s page: their picture, details, notes and history" },
    { id: "reports", name: "See how the team is doing", text: "How fast customers get an answer, when they write, what they need and who does the work.", alt: "Reports: answer time and message charts for the last seven days" },
  ],
  facts: [
    ["Connects to", "WhatsApp numbers, the official WhatsApp API, Gmail, Microsoft 365 and other mailboxes"],
    ["For the team", "Accounts by invitation, roles and two-step sign-in"],
    ["Works on", "Phone, tablet and computer, in Malay and English, light and dark"],
    ["Built with", "Laravel, React, TypeScript and Tailwind CSS"],
  ],
};
