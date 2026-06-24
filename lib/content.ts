import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  FileCheck2,
  Fuel,
  Gauge,
  HardHat,
  Headset,
  Network,
  PackageCheck,
  RadioTower,
  ShieldCheck,
  Truck,
  UsersRound
} from "lucide-react";

export const contact = {
  address: "11, Afolabi Lesi Street, Off Town Planning Way, Ilupeju, Lagos, Nigeria",
  email: "office@dominionoilfields.com",
  phones: ["+234 1 453 7716", "+234 803 583 5550"]
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products & Services", href: "/services" },
  { label: "HSE", href: "/hse" },
  { label: "Employee Management", href: "/employee-management" },
  { label: "ICT Services", href: "/ict-services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" }
];

export const services = [
  {
    title: "AGO Importation",
    description:
      "Structured sourcing and importation support for Automotive Gas Oil supply programs serving industrial and energy users.",
    icon: Fuel
  },
  {
    title: "Petroleum Product Supply",
    description:
      "Reliable petroleum product procurement, documentation, logistics coordination, and client delivery support.",
    icon: Gauge
  },
  {
    title: "Oilfield Support Services",
    description:
      "Operational support for upstream, midstream, and field activity needs across Nigeria's energy sector.",
    icon: HardHat
  },
  {
    title: "Health, Safety & Environment Services",
    description:
      "HSE advisory, field safety processes, compliance support, incident prevention, and safety culture programs.",
    icon: ShieldCheck
  },
  {
    title: "Employee Management",
    description:
      "Manpower coordination, documentation, worker administration, and performance support for corporate teams.",
    icon: UsersRound
  },
  {
    title: "Work Permit Support",
    description:
      "Permit coordination and workforce compliance assistance for corporate and energy-sector engagements.",
    icon: FileCheck2
  },
  {
    title: "Safety Equipment Supply",
    description:
      "Procurement and supply of PPE, field safety equipment, signage, and operational safety consumables.",
    icon: ClipboardCheck
  },
  {
    title: "ICT Solutions",
    description:
      "ICT support, digital workflow tools, infrastructure assistance, and systems advisory for business operations.",
    icon: Network
  },
  {
    title: "Corporate Support Services",
    description:
      "Administrative, documentation, stakeholder coordination, and business support services for organizations.",
    icon: BriefcaseBusiness
  },
  {
    title: "Procurement & Logistics Support",
    description:
      "Vendor coordination, sourcing, supply tracking, and logistics support for energy and industrial clients.",
    icon: Truck
  }
];

export const trustMetrics = [
  { label: "Oilfield Support", icon: Factory },
  { label: "HSE Focused", icon: ShieldCheck },
  { label: "Corporate Services", icon: Building2 },
  { label: "Nigeria-Based Operations", icon: RadioTower }
];

export const whyChoose = [
  "Integrated services across petroleum support, HSE, ICT, manpower, procurement, and logistics",
  "Nigeria-based operating knowledge for corporate, industrial, and public-sector requirements",
  "Professional documentation, vendor coordination, and responsive project communication",
  "Safety-conscious delivery approach for field-facing and corporate environments",
  "Scalable support model for procurement teams, project teams, and executive stakeholders"
];

export const projectHighlights = [
  "Petroleum product supply coordination for industrial energy users",
  "HSE advisory, safety equipment sourcing, and field compliance assistance",
  "Employee administration and workforce documentation for corporate operations",
  "ICT support and digital workflow planning for operational teams",
  "Procurement, logistics, and vendor coordination for energy-sector requirements"
];

export const futureFeatures = [
  "Client service request portal",
  "Vendor and procurement management portal",
  "Employee management dashboard",
  "HSE incident reporting system",
  "Document approval workflow",
  "AI-powered customer support assistant",
  "Executive operations dashboard"
];

export const socialLinks = ["LinkedIn", "X", "Facebook"];

export const values = [
  {
    title: "Safety-Led Delivery",
    description:
      "Every engagement is approached with practical controls, clear documentation, and respect for people, assets, and the environment.",
    icon: ShieldCheck
  },
  {
    title: "Operational Readiness",
    description:
      "Dominion supports clients with services built for real procurement cycles, site requirements, and corporate approval workflows.",
    icon: CheckCircle2
  },
  {
    title: "Responsive Partnership",
    description:
      "The company works closely with client teams to clarify scope, coordinate vendors, and keep service delivery accountable.",
    icon: Headset
  },
  {
    title: "Corporate Discipline",
    description:
      "Structured communication, traceable records, and professional service standards help clients move with confidence.",
    icon: PackageCheck
  }
];
