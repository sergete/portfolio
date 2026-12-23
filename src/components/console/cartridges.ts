import {
  User,
  Briefcase,
  Cpu,
  GraduationCap,
  Globe,
  Send,
  type LucideIcon,
} from "lucide-react";

export type SectionId =
  | "home"
  | "experience"
  | "skills"
  | "academy"
  | "languages"
  | "contact";

export interface CartridgeItem {
  id: SectionId;
  label: string;
  shortLabel: string;
  code: string;
  accentColor: string;
  icon: LucideIcon;
}

export const CARTRIDGES: CartridgeItem[] = [
  {
    id: "home",
    label: "Profile",
    shortLabel: "Home",
    code: "01",
    accentColor: "#0AB9E6",
    icon: User,
  },
  {
    id: "experience",
    label: "Experience",
    shortLabel: "Exp",
    code: "02",
    accentColor: "#FF3C28",
    icon: Briefcase,
  },
  {
    id: "skills",
    label: "Tech Stack",
    shortLabel: "Skills",
    code: "03",
    accentColor: "#22C55E",
    icon: Cpu,
  },
  {
    id: "academy",
    label: "Edu & Certs",
    shortLabel: "Edu",
    code: "04",
    accentColor: "#EAB308",
    icon: GraduationCap,
  },
  {
    id: "languages",
    label: "Languages",
    shortLabel: "Lang",
    code: "05",
    accentColor: "#A855F7",
    icon: Globe,
  },
  {
    id: "contact",
    label: "Contact",
    shortLabel: "Co-Op",
    code: "06",
    accentColor: "#00E5D4",
    icon: Send,
  },
];
