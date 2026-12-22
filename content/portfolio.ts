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
