import { site } from "./site";

export type Screen = {
  /** Pictures: public/work/<slug>-<id>.webp (1920 x 1200) and <slug>-<id>-phone.webp. */
  id: string;
  name: string;
  text: string;
  alt: string;
  /** "wide" has no phone picture, "phone" has no wide one. */
  only?: "wide" | "phone";
  /** The wide picture's size, when it is not 1920 x 1200. */
  size?: [number, number];
  /** Made for a screen on a wall, so it is shown on one. */
  tv?: boolean;
};

export type Product = {
  /** Its address, and the start of its picture names. */
  slug: string;
  name: string;
  /** One line, under the name on its own page and on its card. */
  lead: string;
  problem: string;
  meaning?: string;
  /** Work I did before that led to it. Keep client names out of it. */
  background?: string;
  /** Picture on the laptop on the home page's card, 1920 x 1200 or 1600 x 1000. */
  cover: string;
  /** Picture on the phone beside it, when it is not <cover>-phone. */
  phoneCover?: string;
  screens: Screen[];
  facts: [string, string][];
  /** Shown as a link where the code is public. */
  code?: string;
  /** The code can be read on GitHub, but has no open source licence. */
  proprietary?: boolean;
  demo?: string | null;
  /** What the short recording shows, when there is one: public/work/<slug>-demo.mp4 and <slug>-demo-phone.mp4. */
  video?: string;
};

const github = (name: string) => `https://github.com/mustarishafiq/${name}`;

/**
 * A new product also needs its own app/<slug>/page.tsx. One shared app/[product] page does not work here: its
 * file names have a $ in them, Cloudflare redirects those forever, and the page can open empty.
 *
 * My own products, so unlike the systems in portfolio.ts they can be named and shown. The home page
 * shows them in this order.
 */
export const products: Product[] = [
  {
    slug: "sahut",
    name: "Sahut",
    lead: "One inbox for every WhatsApp number and mailbox a business has.",
    problem: "A shop with several WhatsApp numbers answers its customers from several phones, and messages get missed. Sahut brings the numbers and the email together, so the team sees who is waiting, who is answering and what was promised.",
    meaning: "Sahut is Malay for answering when someone calls.",
    cover: "sahut-inbox",
    demo: site.sahutDemo,
    code: github("sahut"),
    proprietary: true,
    video: "Sahut answering a waiting customer, who writes back, then showing every conversation on the live page",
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
  },
  {
    slug: "docknet",
    name: "DockNet",
    lead: "Weighs lorries in and out, and works out what the goods weigh.",
    problem: "At a weighbridge, someone reads the number off the indicator, writes it down and subtracts the empty lorry later. Containers make it harder, because one lorry leaves them and another picks them up. DockNet reads the indicator, waits until the weight is steady, saves it and does the sums.",
    meaning: "Dock is where the lorry stops, and net is the weight of the goods.",
    background: "It comes from experience: I have handled more than 50 weighbridges of several brands, for three clients.",
    cover: "docknet-weigh",
    code: github("docknet"),
    video: "DockNet weighing one lorry in with its load, then out again empty, and showing the net weight on the ticket",
    screens: [
      { id: "weigh", name: "Green means it is ready", text: "The screen is yellow while the weight still moves and green once it is steady. Only then can it be saved, and each lorry has to leave before the next weight.", alt: "The weighing page: a stable 32,450 kg with a lorry on the weighbridge" },
      { id: "trailer", name: "Weigh a container on its own", text: "Say what is on the lorry each time it is weighed. From the differences, DockNet works out the prime mover, the container and the goods inside.", alt: "A container lorry being weighed, with 17,400 kg of goods" },
      { id: "yard", name: "Know what is in the yard", text: "A container or chassis left behind stays in the list, empty or loaded, until any lorry takes it away.", alt: "The yard: containers and a chassis, each with its weight and when it came in" },
      { id: "ticket", name: "Keep a ticket for every visit", text: "Each weighing has its time and operator, and the slip can be printed. A weight typed in by hand is always marked.", alt: "A ticket with 15,440 kg of goods in the container, and the time of each weighing" },
      { id: "once", name: "Weigh a regular lorry once", text: "DockNet already knows how much it weighs empty, so it can unload and go. The slip says the empty weight was recorded earlier, and when.", alt: "Weighing in a regular lorry at 32,400 kg. Its recorded empty weight gives 19,975 kg of goods straight away" },
      { id: "deduct", name: "Take off moisture and dirt", text: "Deduct a percentage, a number of kilograms, or both. The ticket keeps the weight before and after, and the reason.", alt: "A ticket with 743 kg taken off for moisture and packaging, leaving 19,377 kg" },
      { id: "correct", name: "Fix a mistake without hiding it", text: "A wrong plate, company or product can be corrected, but the weights cannot. The ticket keeps the old values, with who changed them and why.", alt: "A corrected ticket: the company and product before and after, with the person and the reason" },
      { id: "queue", name: "Call lorries in order", text: "Lorries can book a time, then wait for their number. Each time slot takes only as many as you allow.", alt: "The queue: three lorries waiting with their numbers, and the time slots for today" },
      { id: "display", name: "Tell the driver what to do", text: "A screen outside shows the plate, the weight and one instruction, and who comes in next. DockNet can also switch the lights and open the barrier.", alt: "The outdoor screen: plate KEF7093, 32,450 kg, stay still, and the next lorries in the queue", only: "wide", tv: true },
      { id: "kiosk", name: "Let drivers weigh themselves", text: "On a touch screen beside the weighbridge, the driver types the plate and picks the product. Overloaded lorries and anything unusual still go to the operator.", alt: "The driver's touch screen: weighing in JTR8841 at 31,840 kg, with a button for each product", only: "wide" },
      { id: "orders", name: "Follow each order to the last tonne", text: "Link a lorry to a purchase or delivery order. DockNet shows what has arrived, what is left, and when a load differs from the weight on the paper.", alt: "Three orders, each with the tonnes delivered and the balance" },
      { id: "invoices", name: "Turn tickets into an invoice", text: "Set a price per tonne, pick the company, and the loads are added up with tax. Send it as a PDF by email or WhatsApp.", alt: "Choosing the loads for an invoice, with the price of each one and the total with tax" },
      { id: "payments", name: "Take payment in parts", text: "Record each payment as it comes in, by bank transfer, cash or cheque. Every one has its own receipt, and the invoice shows what is left.", alt: "An invoice with a bank transfer and a cheque already paid, and the balance still owed" },
      { id: "statement", name: "See who owes you, and since when", text: "Each company has a statement with its invoices, payments and how many days they are late. Send it, print it or save it as Excel.", alt: "A company statement: RM 232,105.46 owed, about half of it 61 to 90 days late" },
      { id: "export", name: "Pass the figures to accounts", text: "Save the month's invoices as a file for SQL Account, AutoCount, Xero or QuickBooks, with your own account codes. Compare the columns the first time you import one.", alt: "Exporting three sales invoices for AutoCount, with a total of RM 411,399.07" },
      { id: "einvoice", name: "Send it to MyInvois", text: "Invoices go to LHDN as e-invoices, and so do self-billed ones for suppliers who are not in business. DockNet shows whether each one is valid, or why it was rejected, and puts the QR code on the PDF.", alt: "An invoice marked valid at LHDN, with buttons to open it there and check its status" },
      { id: "credit", name: "Correct an invoice after it is issued", text: "Wrong price or a rejected load? Issue a credit, debit or refund note from the invoice. What the customer owes updates straight away, and the note can go to LHDN too.", alt: "Choosing between a credit and a debit note, with a credit for one of the loads on the invoice" },
      { id: "combined", name: "Send small sales once a month", text: "Buyers who did not ask for an e-invoice go into one combined invoice for the month. DockNet shows the date it is due at LHDN.", alt: "Twelve sales waiting to be combined, with their total and the date to send them by" },
      { id: "lists", name: "Notice an odd empty weight", text: "DockNet learns what each lorry usually weighs when it is empty. If today is far off, it asks before saving. It may be the wrong plate, or load left behind.", alt: "The list of lorries with their usual empty weight. One was about two tonnes heavier the last time" },
      { id: "expiry", name: "Renew before it expires", text: "Road tax, PUSPAKOM inspections, driving licences and the weighbridge's own calibration certificate, all in one list. The operator is told when the lorry is being weighed.", alt: "Five documents to renew, the first already expired and the rest due within 26 days" },
      { id: "names", name: "One company, one name", text: "Names that look alike are shown side by side. Merge them, and old tickets and reports follow.", alt: "Two pairs of company names that differ by a letter or two, each with a button to merge them" },
      { id: "drivers", name: "Take the driver off the weight", text: "Drivers are weighed every week. If another driver takes the lorry out, the difference does not end up in the goods.", alt: "Drivers with their latest weight, and who is due to be weighed" },
      { id: "summary", name: "See the tonnes", text: "What was received and sent out each day. Split it by product, company, lorry, driver or hour, and save it as PDF or Excel.", alt: "Reports: tonnes received and dispatched for the last 14 days" },
      { id: "portal", name: "Give customers their own page", text: "Each company gets a private link to its loads, slips, orders, invoices and statement. It never sees anyone else's.", alt: "A supplier's page: what it is owed, 72 loads delivered and the latest slips" },
      { id: "sites", name: "Watch every site from the office", text: "Sites far apart send their weights, tickets, yard and invoices to one page. When the internet is down a site keeps weighing, and sends the rest later.", alt: "Three sites, each with the live weight on its weighbridges and the tonnes for today" },
    ],
    facts: [
      ["Connects to", "Weighbridge indicators through a serial or USB cable. It can find the settings itself, for Yaohua, Mettler Toledo and common text formats"],
      ["Works on", "Phone, tablet and computer, in English and Malay"],
      ["Cameras", "Saves a picture at every weighing. The plate is filled in by a camera or service that reads plates"],
      ["More than one weighbridge", "A lorry can weigh in on one and out on another, and reports can be split by branch"],
      ["Overloaded lorries", "Warns above the limit you set, and can wait for an admin to release the lorry"],
      ["Without internet", "Runs on the PC beside the weighbridge. A daily backup stays on the PC. The records and camera pictures can also be copied to another drive or the cloud"],
      ["Other systems", "Files for SQL Account, AutoCount, Xero and QuickBooks, and an API and webhooks for your own software"],
      ["WhatsApp", "Slips, invoices and statements can go out by themselves, from your own business number. Meta charges for the messages"],
      ["Who can do what", "Five roles: admin, supervisor, operator, accounts and viewer"],
      ["For the admin", "A history of every weighing, correction and settings change, with the person who did it"],
      ["Built with", "Node.js, SQLite and plain JavaScript"],
    ],
  },
  {
    slug: "orderia",
    name: "Orderia",
    lead: "Every order from every channel, from new to delivered.",
    problem: "An online seller gets orders from WhatsApp, Facebook, a website and three marketplaces, each with its own list. Stock is counted by hand, and it is easy to sell what is no longer there. Orderia puts the orders, stock, packing and parcels in one place.",
    cover: "orderia-shops",
    phoneCover: "orderia-counter-phone",
    code: github("orderia"),
    proprietary: true,
    video: "Orderia taking a new WhatsApp order, then scanning its label and each product until the parcel is packed",
    screens: [
      { id: "dashboard", name: "See what needs doing now", text: "New orders, parcels to pack and the ones with a problem come first. Below them are today's sales against yesterday, and which channel they came from.", alt: "The dashboard: 39 new orders, 31 being processed, and the orders that need attention" },
      { id: "orders", name: "Keep every order in one list", text: "Orders are typed in, imported from Excel or brought in from a marketplace. One with an incomplete address, not enough stock or an unconfirmed payment is held back until it is solved.", alt: "New orders from Facebook and WhatsApp, each with its products, payment and courier" },
      { id: "shops", name: "Count the stock once", text: "Shopee, TikTok Shop and Lazada orders sit beside the rest. All of them take from the same stock, and the balance can be sent back to each shop.", alt: "Three marketplace shops with their sales for the week and the orders to arrange" },
      { id: "pack", name: "Pack without mistakes", text: "Scan the label, then each product, with a scanner or the phone's camera. A wrong or extra item is stopped with a sound.", alt: "Packing an order: two of its three units have been scanned" },
      { id: "courier", name: "Choose the courier by price", text: "Each parcel shows its price and whether another courier is cheaper. Book up to 100 at once, then print their labels in one PDF.", alt: "Fourteen parcels to book, each with its courier, its price and a cheaper choice" },
      { id: "counter", name: "Sell at the counter too", text: "Scan or press a product, take cash, QR or card, and print the receipt. The till is counted at the end of each shift.", alt: "The counter: pictures of the products, and a cart with a total of RM80.00" },
      { id: "purchases", name: "Know what to buy", text: "Orderia looks at recent sales, the stock left and how long each supplier takes, then suggests how much to order.", alt: "Products to buy from a supplier. One of them runs out today" },
      { id: "promotions", name: "Give the right discount", text: "Discount codes, promotions with dates and wholesale prices. When more than one applies, the buyer gets the cheapest price.", alt: "Four discount codes: two running, one not started and one ended" },
      { id: "messages", name: "Tell buyers where it is", text: "A WhatsApp message or email goes out when the order is received, sent or delivered. You choose which ones, and see whether they were read.", alt: "Messages to buyers, marked as arrived or read" },
      { id: "cod", name: "Follow the COD money", text: "See how much each courier still holds and which payments are late. Paste the numbers from their statement to match the orders together.", alt: "COD money held by three couriers, with nine late orders at one of them" },
      { id: "einvoice", name: "Make e-invoices for LHDN", text: "A month of sales goes out as one e-invoice. A buyer who wants their own scans the code on the parcel and fills in the details.", alt: "e-Invoices: three requests from buyers, and the ones already valid" },
      { id: "commission", name: "Pay agents what they earned", text: "Agents log in to enter their own orders and see only those. Commission is ready to pay once the parcel arrives and the money is in.", alt: "Five sellers with their sales, their commission and what is ready to pay" },
      { id: "reports", name: "See the profit, not only the sales", text: "Refunds, product cost, courier charges and COD fees are taken off. Compare any dates with the period before, and save the tables for Excel.", alt: "Reports: sales, orders, average order and profit for the last seven days" },
    ],
    facts: [
      ["Connects to", "Shopee, TikTok Shop, Lazada, couriers through EasyParcel, the official WhatsApp API and LHDN MyInvois"],
      ["Before going live", "These connections follow each service's official documents and are tested with sample answers, not yet with live accounts"],
      ["More than one warehouse", "Each has its own stock and shelves. Orderia picks the one an order leaves from"],
      ["Bundles", "Several products at one price. The stock follows the products inside"],
      ["Automation", "Can process complete orders, choose the courier and cancel unpaid ones. It is all off until you turn it on"],
      ["For the team", "Accounts by invitation, for admins, sales, store and outside agents"],
      ["Works on", "Phone, tablet and computer, in Malay and English"],
      ["Built with", "Laravel, plain CSS and JavaScript"],
    ],
  },
  {
    slug: "asetra",
    name: "Asetra",
    lead: "Shows who has every laptop, licence and box of pens in the office.",
    problem: "Laptops change hands, licences renew for people who have left, and stationery runs out without anyone noticing. Asetra keeps all three in one place. Staff ask for what they need, the right people approve it, and every handover is recorded.",
    cover: "asetra-home",
    code: github("asetra"),
    proprietary: true,
    video: "Asetra approving a request, handing a laptop to a colleague, then showing what the office spent",
    screens: [
      { id: "home", name: "Start with what needs you", text: "The first page puts the most urgent things on top: late returns, licences about to end, requests waiting for you and devices to repair.", alt: "Asetra’s home page: 36 things that need attention, with the most urgent listed first" },
      { id: "item", name: "The whole story of a device", text: "Who has it, what it is worth now, how long it should last and everyone who had it before. A QR label on the device opens this page.", alt: "A laptop’s page: its holder, current value, warranty and history" },
      { id: "approvals", name: "Approve in one tap", text: "Each request shows how far it has come and who is next. Several can be approved together.", alt: "Requests for devices, licences and stationery, each with its approval steps" },
      { id: "rules", name: "Your own approval steps", text: "Turn approval on or off for devices, licences, stationery and stock transfers. Each can have up to four steps, or need approval only above an amount.", alt: "Settings: the approval steps for using a device and for using a licence" },
      { id: "licences", name: "See renewals before they come", text: "A calendar shows which licences end in which month, and each card shows how many seats nobody uses. Licence keys are encrypted, and opening one is recorded.", alt: "Licences: a renewal calendar for the year and a card for each licence with its used seats" },
      { id: "stationery", name: "Stationery for each branch", text: "Every branch keeps its own stock. Staff take what they need, stock can move between branches, and the buying list writes itself.", alt: "Stationery at headquarters: four items running low, and which departments used the most" },
      { id: "audit", name: "Check what is really there", text: "Walk around with a phone and scan each label. What is left on the list is what nobody has found.", alt: "Audit: nine locations with the number of devices to check in each" },
      { id: "reports", name: "Know where the money went", text: "Spending by month and by supplier, what the devices are worth, seats paid for but empty, and repair costs. Print it or export it.", alt: "A spending report: a column for each month and the suppliers paid the most" },
    ],
    facts: [
      ["Many companies", "One installation serves many companies, each with its own data, plan and colours"],
      ["Payments", "Subscriptions can be paid through Bayarcash, senangPay, SecurePay, Billplz or CHIP"],
      ["Works on", "Phone, tablet and computer, in English and Malay, light or dark"],
      ["Built with", "Laravel, with SQLite or MySQL"],
    ],
  },
  {
    slug: "padanbank",
    name: "PadanBank",
    lead: "Finds out which customer paid which invoice.",
    problem: "Someone in accounts opens the bank statement, opens the invoice list, and checks line by line who has paid. Names are cut short, one payment covers two invoices, and the amount can be a little off. PadanBank suggests the match and explains it. A person decides.",
    meaning: "Padan is Malay for match.",
    cover: "padanbank-dashboard",
    code: github("padanbank"),
    video: "PadanBank confirming 27 certain matches together, then one more after showing why it was suggested",
    screens: [
      { id: "dashboard", name: "See where the money stands", text: "Every payment flows into a status: confirmed, certain, to review or no match. Below it are weekly income, unpaid invoices and who owes the most.", alt: "PadanBank’s dashboard: money in, drawn as lines that flow to each status" },
      { id: "review", name: "Decide one row at a time", text: "The bank line is on the left, the suggested invoice on the right, and the score between them. Certain matches can be confirmed together.", alt: "The review list: payments beside the invoices they may belong to" },
      { id: "match", name: "Know why it was suggested", text: "Each clue adds points: the invoice number, the amount, the name and the date. It learns payer names from every confirmation.", alt: "One match, with the clues that support it" },
      { id: "pdf", name: "Read the statement as it comes", text: "Excel, CSV or PDF, from any bank. For a PDF it rebuilds the table, then checks every line against the running balance.", alt: "A PDF statement that was read and agrees with its balance", only: "wide" },
      { id: "reminders", name: "Remind the ones who are late", text: "A message is ready in three tones, for a person to read and send. A customer whose payment may already be in is left out until it is checked.", alt: "Overdue customers, each with a reminder to write", only: "wide" },
    ],
    facts: [
      ["Large payments", "Need a second person, and payments split to stay under the limit are pointed out"],
      ["For the team", "Staff, supervisor and admin roles, with a history of every decision"],
      ["Many companies", "Each company’s data is kept apart in the database itself"],
      ["Built with", "Laravel, React, TypeScript, PostgreSQL and Docker"],
    ],
  },
  {
    slug: "mcp-gateway",
    name: "MCP Gateway",
    lead: "Lets AI apps use a system that only has an ordinary API.",
    problem: "Many systems have an API but cannot be used from Claude, ChatGPT or Cursor. MCP Gateway sits in between. Import the API once, choose what the AI may use, and get one address that works in any compatible app. The original system does not change.",
    cover: "mcp-gateway-systems",
    code: github("mcp-gateway"),
    video: "MCP Gateway connecting an HR system in three steps, then showing AI apps calling each system live",
    screens: [
      { id: "systems", name: "See what is plugged in", text: "Systems on one side, AI apps on the other, and each call moving between them as it happens.", alt: "The live map: four systems joined to AI apps through the gateway" },
      { id: "add", name: "Add a system in three steps", text: "Bring an OpenAPI, Swagger or Postman file, or paste a cURL command. Then pick the endpoints. Anything that changes data stays off until an admin turns it on.", alt: "Choosing endpoints while adding a system", only: "wide" },
      { id: "test", name: "Try a tool before the AI does", text: "Run it from the dashboard and see the exact answer. The gateway adds the system’s password itself, and the AI never sees it.", alt: "Testing a tool and reading its answer" },
      { id: "log", name: "Know what was called", text: "Every call is recorded, with the success rate and the most used tools for the last 24 hours.", alt: "The call log with a chart, the success rate and the most used tools", only: "wide" },
      { id: "tv", name: "Put it on the wall", text: "A full-screen display for the office TV shows the day at a glance.", alt: "The TV display: a clock of the last 24 hours of calls", only: "wide", size: [1280, 720], tv: true },
    ],
    facts: [
      ["Access", "Set per person and per system, with reading and writing kept separate"],
      ["Sign-in", "OAuth for the AI apps, and personal tokens for the ones without it"],
      ["Works on", "Phone, tablet, computer and TV"],
      ["Built with", "TypeScript, Node.js, PostgreSQL and Docker"],
    ],
  },
  {
    slug: "selaras",
    name: "Selaras",
    lead: "Project management for every team, not only developers.",
    problem: "Project tools are often made for software teams, so marketing, finance and HR go back to spreadsheets. Selaras starts from a template for each kind of team, and they can change the statuses, fields and approvals without code.",
    meaning: "Selaras is Malay for in step with each other.",
    cover: "selaras-board",
    code: github("selaras"),
    video: "Selaras approving a request, opening a task, and showing the timeline and the monitor page",
    screens: [
      { id: "board", name: "Move the work along", text: "Drag a card when its status changes, or change it from your phone. The same tasks can be seen as a list, a timeline, a sprint or a report.", alt: "A project board with cards grouped by status" },
      { id: "work", name: "Open it and know what to do", text: "My work shows what is late, what is due and what waits for your approval, from every project.", alt: "My work: late tasks, approvals and the coming days" },
      { id: "schedule", name: "Plan around real days", text: "Weekends, public holidays and linked tasks are counted when a date moves.", alt: "The schedule: tasks from every project across several weeks" },
      { id: "monitor", name: "See trouble early", text: "Late and blocked tasks, each person’s load and the health of every project, also full screen on the office TV.", alt: "Monitor: counts, project health and workload" },
      { id: "ai", name: "Start from a rough plan", text: "Write a plan or paste meeting notes, and the assistant drafts tasks with dates and people. Nothing is added until you have reviewed it.", alt: "The assistant’s draft of tasks to review", only: "wide" },
    ],
    facts: [
      ["Also has", "Sprints, time tracking, documents, request forms and guest access for clients"],
      ["Connects to", "GitHub, GitLab, Bitbucket, calendars, email, WhatsApp and Telegram"],
      ["Works on", "Phone, tablet and computer, in Malay and English"],
      ["Built with", "TypeScript, Node.js, React and PostgreSQL"],
    ],
  },
  {
    slug: "alatpinjam",
    name: "AlatPinjam",
    lead: "Shows who has which tool, where it is and when it is due back.",
    problem: "A drill leaves the store, goes to a site, then to another person, and nobody is sure who has it. With AlatPinjam, people scan the tool when they take it, pass it on or bring it back.",
    meaning: "Alat pinjam is Malay for borrowed tools. The app works in English and Malay.",
    cover: "alatpinjam-home",
    code: github("alatpinjam"),
    video: "AlatPinjam lending a hammer to a site, then showing it on the map and in the activity feed",
    screens: [
      { id: "home", name: "See what is out", text: "The first page counts the tools on loan and puts the late one on top, with a button to call or remind the person. The map shows where each person last scanned a tool.", alt: "AlatPinjam’s home page: six tools out and one late, with the people who have them on a map" },
      { id: "item", name: "One page for each tool", text: "Who has it, since when, what for and where it belongs. A QR code, NFC tag or barcode opens it.", alt: "A hammer’s page: who has it, when it is due back and where it is on the map" },
      { id: "kit", name: "Take a whole kit", text: "Tools that always travel together can be borrowed, returned or booked in one go. One QR code on the box covers everything inside.", alt: "A tool kit: which of its five tools are available, and who has the rest" },
      { id: "book", name: "Book it for later", text: "The week shows when each tool is free, so two people do not plan on the same one.", alt: "A week of bookings for each tool" },
      { id: "service", name: "Keep it in working order", text: "Service comes due by date or by hours of use. A tool that is overdue can be held back until it is done.", alt: "Service: what is due now, soon and later, with the cost" },
      { id: "audit", name: "Count the store", text: "Scan what is on the shelf, and it lists what is missing or in the wrong place.", alt: "Stock audit: choosing which place to count" },
      { id: "kiosk", name: "One tablet for the store", text: "People without the app tap their face, enter a PIN if they have one, and take a tool or a kit.", alt: "The store tablet: scan a tool to start" },
    ],
    facts: [
      ["Reminders", "In the app, by email and by WhatsApp"],
      ["Works on", "Phone, tablet and computer, in English and Malay"],
      ["To start", "Bring the tool list in from Excel and print the labels"],
      ["Built with", "Laravel, OpenStreetMap, and SQLite, MariaDB or PostgreSQL"],
    ],
  },
  {
    slug: "bahagibil",
    name: "BahagiBil",
    lead: "Splits a restaurant bill from one photo.",
    problem: "One person pays, then works out who had what, plus service charge and tax. With BahagiBil they take a photo of the receipt and send one link. Friends tap what they had, and nobody needs an app or an account.",
    meaning: "Bahagi bil is Malay for split the bill.",
    cover: "bahagibil-demo",
    phoneCover: "bahagibil-pick-phone",
    code: github("bahagibil"),
    video: "BahagiBil turning a receipt into a shared bill, where three friends tap what they had",
    screens: [
      { id: "check", name: "Check the receipt", text: "The items, service charge and tax are read from the photo, then compared with the printed total.", alt: "Checking the items that were read from a receipt", only: "phone" },
      { id: "pick", name: "Tap what you had", text: "Everyone gets a colour. An item with two colours is shared by two people.", alt: "Friends’ colours on the items they picked", only: "phone" },
      { id: "pay", name: "Pay your share", text: "Each person sees their amount and a DuitNow QR to pay from their own bank app.", alt: "One person’s share, with a QR code to pay", only: "phone" },
    ],
    facts: [
      ["Correct to the sen", "All the shares together always equal the bill"],
      ["Private", "No accounts, cookies or tracking, and bills are deleted after 30 days"],
      ["Reading", "Done on its own server first. AI is only the backup"],
      ["Built with", "Laravel, React, SQLite, Tesseract and Docker"],
    ],
  },
  {
    slug: "keepslip",
    name: "Keepslip",
    lead: "Keeps receipts, and reminds you before a warranty ends.",
    problem: "The receipt has faded or gone missing by the time something breaks. With Keepslip you send a photo to your own Telegram bot. It keeps the photo, reads the shop, total and date, and asks you to check them.",
    cover: "keepslip-demo",
    phoneCover: "keepslip-receipts-phone",
    code: github("keepslip"),
    video: "Keepslip reading a receipt from its photo, adding a two-year warranty, and listing it with the others",
    screens: [
      { id: "check", name: "It never saves a guess", text: "What it read is shown beside the photo. You save it, or fix it first.", alt: "A receipt that was just read, with its photo", only: "phone" },
      { id: "receipts", name: "Find it later", text: "Search by shop or by anything printed on the receipt, and see what is still under warranty.", alt: "A list of receipts by month", only: "phone" },
      { id: "tax", name: "Ready for tax", text: "It suggests which receipts may count, applies the limits, and puts the list and photos in one file.", alt: "Receipts counted for tax in 2026", only: "phone" },
    ],
    facts: [
      ["Reminders", "In Telegram, 30 days and 7 days before a warranty ends"],
      ["Reads", "Receipts in many languages and any currency"],
      ["Your data", "Kept on your own computer or server"],
      ["Still new", "Everything here works, but keep your paper receipts for now"],
      ["Built with", "Laravel, PostgreSQL, Telegram and Docker"],
    ],
  },
];
