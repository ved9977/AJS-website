import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  type EnquiryType,
  type GroupDivisionKey,
} from '../types';

export function makeSafeId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'item';
  const rand = Math.random().toString(36).slice(2, 10);
  return `${cleanPrefix}-${Date.now().toString(36)}-${rand}`.slice(0, FIELD_LIMITS.idMax);
}

export function trimTo(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function getRoutingDestination(
  division: GroupDivisionKey,
  enquiryType: EnquiryType,
): string {
  if (division === 'veltriq' || enquiryType === 'Software Demo') {
    return 'ASJ Veltriq Solutions Desk';
  }
  if (division === 'infra' || enquiryType === 'Project Quotation') {
    return 'ASJ Infraprojects Estimating Desk';
  }
  if (enquiryType === 'Career Application') {
    return 'ASJ Group Talent & HR Desk';
  }
  if (enquiryType === 'Partnership') {
    return 'ASJ Group Corporate Strategy Office';
  }
  return 'ASJ Group Corporate Desk';
}

export function getEffectiveDivision(
  selectedDivision: GroupDivisionKey,
  enquiryType: EnquiryType,
): GroupDivisionKey {
  if (enquiryType === 'Software Demo') return 'veltriq';
  if (enquiryType === 'Project Quotation') return 'infra';
  return selectedDivision;
}

export interface EnquiryFormInput {
  division: GroupDivisionKey;
  enquiryType: EnquiryType;
  name: string;
  email: string;
  phone: string;
  organization: string;
  subject: string;
  message: string;
}

export function validateEnquiryInput(input: EnquiryFormInput): string | null {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const phone = input.phone.trim();

  if (name.length < 2) return 'Please enter your full name (at least 2 characters).';
  if (name.length > FIELD_LIMITS.nameMax) return `Name must be under ${FIELD_LIMITS.nameMax} characters.`;
  if (!EMAIL_REGEX.test(email) || email.length > FIELD_LIMITS.emailMax) {
    return 'Please enter a valid email address.';
  }
  if (phone.length > FIELD_LIMITS.phoneMax) return 'Phone number is too long.';
  if (message.length < FIELD_LIMITS.messageMin) {
    return `Please include at least ${FIELD_LIMITS.messageMin} characters in your message.`;
  }
  if (message.length > FIELD_LIMITS.messageMax) {
    return `Message must stay within ${FIELD_LIMITS.messageMax} characters.`;
  }
  return null;
}

export const WHATSAPP_CONTACTS = {
  veltriq: {
    label: 'ASJ Veltriq Technologies Pvt Ltd',
    number: '917776081234',
    display: '+91 7776081234',
    defaultText:
      'Hello ASJ Veltriq Technologies Pvt Ltd, I would like to discuss software development, ERP, or cloud solutions.',
  },
  infra: {
    label: 'ASJ Infraprojects',
    number: '917776081234',
    display: '+91 7776081234',
    defaultText:
      'Hello ASJ Infraprojects, I would like to request a quotation or discuss a civil contracting project.',
  },
} as const;

export const INFRA_SECONDARY_PHONE = {
  href: 'tel:+919561017811',
  display: '+91 9561017811',
} as const;

export function buildWhatsAppUrl(
  division: 'veltriq' | 'infra',
  customText?: string,
): string {
  const target = WHATSAPP_CONTACTS[division];
  const text = encodeURIComponent(customText || target.defaultText);
  return `https://wa.me/${target.number}?text=${text}`;
}
