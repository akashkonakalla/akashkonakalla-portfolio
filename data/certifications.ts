export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  note?: string;
  credentialUrl?: string | null;
}

export const certifications: CertificationItem[] = [
  {
    id: "oci-foundations-2026",
    title: "Oracle Cloud Infrastructure Foundations Associate",
    issuer: "Oracle",
    date: "August 2026",
    credentialUrl: null,
  },
  {
    id: "linguaskill-2025",
    title: "Linguaskill English — CEFR B1",
    issuer: "Cambridge University Press & Assessment",
    date: "2025",
    credentialUrl: null,
  },
  {
    id: "salesforce-ai-associate-2024",
    title: "Salesforce AI Associate",
    issuer: "Salesforce",
    date: "October 2024",
    credentialUrl: null,
  },
  {
    id: "aws-ccp-2024",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "2024",
    credentialUrl: null,
  },
  {
    id: "redhat-rhel-2024",
    title: "Red Hat Enterprise Linux Certification",
    issuer: "Red Hat",
    date: "2024",
    note: "Exact official Red Hat credential title and verification link to be added upon verification.",
    credentialUrl: null,
  },
];
