export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  tags: string[];
}

const CREDLY_WALLET_URL =
  "https://www.credly.com/users/lagarde-john-christian-m/badges/credly";

export const certifications: Certification[] = [
  {
    id: "ibm-cloud-computing-fundamentals",
    title: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Oct 27, 2026",
    credentialUrl: CREDLY_WALLET_URL,
    tags: ["Cloud Computing", "Infrastructure", "IBM"],
  },
  {
    id: "ibm-cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Jun 4, 2026",
    credentialUrl: CREDLY_WALLET_URL,
    tags: ["Cybersecurity", "Network Security", "IBM"],
  },
];