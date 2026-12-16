/**
 * Company facts used across About, Contact, and trust surfaces.
 * Set founder.publish to true only after name, role, photo, and bio are verified.
 * Phone and location render only when set — do not invent unverified contact details.
 */
export interface FounderProfile {
  publish: boolean;
  name: string;
  role: string;
  photoUrl: string;
  shortBio: string;
  responsibilities: string[];
  linkedInUrl?: string;
}

export const FOUNDER: FounderProfile = {
  publish: false,
  name: '',
  role: 'Founder',
  photoUrl: '',
  shortBio: '',
  responsibilities: [],
  linkedInUrl: 'https://www.linkedin.com/company/tekmora-solution'
};

export const COMPANY_CONTACT = {
  email: 'info@tekmorasolution.com',
  linkedInUrl: 'https://www.linkedin.com/company/tekmora-solution',
  /** Display string, e.g. "+1 555 0100". Leave empty until verified. */
  phone: '',
  /** tel: href without spaces, e.g. "+15550100". */
  phoneTel: '',
  /** City / region string. Leave empty until verified. */
  location: ''
} as const;

/** Project-linked trust notes — phrasing must stay tied to published case studies. */
export const TRUST_QUOTES = [
  {
    quote:
      'Receiving moved from paper-heavy, line-by-line SAP re-entry to a structured dock workflow with document intake, PO checks, and verified SAP Business One commits.',
    role: 'Warehouse operations project',
    project: 'Warehouse GRN'
  },
  {
    quote:
      'Leadership could review production and inventory status from SAP Business One in an operating dashboard instead of waiting on month-end exports.',
    role: 'Manufacturing visibility project',
    project: 'SAP B1 Production Dashboard'
  },
  {
    quote:
      'Field teams capture jobs and evidence offline, then sync when connectivity returns — without losing work mid-shift.',
    role: 'Field service project',
    project: 'Matrix'
  }
] as const;

/** Technologies Tekmora actually uses on shipped work — keep this list honest. */
export const TECH_EXPERTISE = [
  {
    name: 'React & TypeScript',
    detail: 'Web applications, admin dashboards, and product interfaces.'
  },
  {
    name: 'Node.js & Express',
    detail: 'API layers, integrations, and application backends.'
  },
  {
    name: 'React Native & Expo',
    detail: 'Cross-platform mobile apps for field and customer workflows.'
  },
  {
    name: '.NET MAUI & ASP.NET',
    detail: 'Mobile and API work where the .NET stack fits the project.'
  },
  {
    name: 'SQL Server & PostgreSQL',
    detail: 'Relational data models for operations, reporting, and product data.'
  },
  {
    name: 'REST APIs & system integrations',
    detail: 'Connecting applications, ERPs, and third-party services.'
  }
] as const;

export const ENGAGEMENT_MODELS = [
  {
    title: 'Fixed-scope projects',
    text: 'A defined product, feature set, or internal system with clear milestones, acceptance criteria, and delivery ownership.'
  },
  {
    title: 'Retainer / ongoing engineering',
    text: 'A reserved capacity model for roadmap work, fixes, and iterations after launch without re-scoping every small change.'
  },
  {
    title: 'White-label / agency partner',
    text: 'Engineering behind your client relationship — you own the account and presentation; we help design and build.'
  }
] as const;
