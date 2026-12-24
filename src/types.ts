export type DivisionKey = 'veltriq' | 'infra';
export type GroupDivisionKey = 'group' | 'veltriq' | 'infra';
export type ThemeMode = 'group' | 'veltriq' | 'infra';
export type PageRoute =
  | 'home'
  | 'veltriq'
  | 'infra'
  | 'about'
  | 'careers'
  | 'contact'
  | 'admin';

export type ProjectPhase = 'ongoing' | 'completed';
export type EnquiryType =
  | 'Software Demo'
  | 'Project Quotation'
  | 'General Enquiry'
  | 'Career Application'
  | 'Partnership';
export type EnquiryStatus = 'new' | 'in-review' | 'responded' | 'archived';
export type ServiceStatus = 'active' | 'draft';
export type JobStatus = 'open' | 'closed';
export type WorkMode = 'On-site' | 'Hybrid' | 'Remote';

export interface ServiceItem {
  id: string;
  division: DivisionKey;
  order: number;
  title: string;
  summary: string;
  capabilities: string[];
  metricLabel?: string;
  status: ServiceStatus;
  createdBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectItem {
  id: string;
  division: DivisionKey;
  title: string;
  client: string;
  location: string;
  category: string;
  phase: ProjectPhase;
  year: string;
  metric: string;
  summary: string;
  imageUrl?: string;
  featured: boolean;
  createdBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface JobOpening {
  id: string;
  division: GroupDivisionKey;
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  experience: string;
  summary: string;
  status: JobStatus;
  createdBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GalleryPhoto {
  id: string;
  division: DivisionKey;
  title: string;
  caption: string;
  location: string;
  category: string;
  imageUrl: string;
  year: string;
  createdBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Enquiry {
  id: string;
  division: GroupDivisionKey;
  enquiryType: EnquiryType;
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  subject?: string;
  message: string;
  routedTo: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface EnquiryPrefill {
  division?: GroupDivisionKey;
  enquiryType?: EnquiryType;
  subject?: string;
  message?: string;
}

export const FIELD_LIMITS = {
  idMax: 128,
  titleMax: 140,
  serviceTitleMax: 120,
  summaryMax: 500,
  projectSummaryMax: 600,
  captionMax: 300,
  nameMax: 120,
  emailMax: 160,
  phoneMax: 32,
  orgMax: 140,
  subjectMax: 180,
  messageMin: 10,
  messageMax: 2000,
  notesMax: 1000,
  capabilitiesMax: 8,
  imageUrlMax: 500,
} as const;

export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
