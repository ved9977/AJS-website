import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { submitPublicEnquiry } from '../lib/dataService';
import {
  buildWhatsAppUrl,
  getEffectiveDivision,
  getRoutingDestination,
  INFRA_SECONDARY_PHONE,
  validateEnquiryInput,
  WHATSAPP_CONTACTS,
} from '../lib/validation';
import {
  FIELD_LIMITS,
  type EnquiryPrefill,
  type EnquiryType,
  type GroupDivisionKey,
} from '../types';

interface SmartEnquiryFormProps {
  prefill?: EnquiryPrefill | null;
  compact?: boolean;
  onSuccessDone?: () => void;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  'Software Demo',
  'Project Quotation',
  'General Enquiry',
  'Career Application',
  'Partnership',
];

export function SmartEnquiryForm({
  prefill,
  compact = false,
  onSuccessDone,
}: SmartEnquiryFormProps) {
  const [division, setDivision] = useState<GroupDivisionKey>(prefill?.division || 'group');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    prefill?.enquiryType || 'General Enquiry',
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState(prefill?.subject || '');
  const [message, setMessage] = useState(prefill?.message || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    id: string;
    routedTo: string;
    division: GroupDivisionKey;
  } | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.division) setDivision(prefill.division);
    if (prefill.enquiryType) setEnquiryType(prefill.enquiryType);
    if (prefill.subject !== undefined) setSubject(prefill.subject);
    if (prefill.message !== undefined) setMessage(prefill.message);
  }, [prefill]);

  const effectiveDivision = getEffectiveDivision(division, enquiryType);
  const routedTo = getRoutingDestination(effectiveDivision, enquiryType);

  const submitBtnClass =
    effectiveDivision === 'veltriq'
      ? 'bg-sky-700 hover:bg-sky-800 text-white'
      : effectiveDivision === 'infra'
        ? 'bg-orange-600 hover:bg-orange-700 text-white'
        : 'bg-slate-900 hover:bg-slate-800 text-white';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const payload = {
      division: effectiveDivision,
      enquiryType,
      name,
      email,
      phone,
      organization,
      subject,
      message,
    };

    const validationError = validateEnquiryInput(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitPublicEnquiry(payload);
      setSubmittedInfo(result);
      setName('');
      setEmail('');
      setPhone('');
      setOrganization('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setError('Unable to submit enquiry right now. Please try again or reach us via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedInfo) {
    const waTarget = submittedInfo.division === 'infra' ? 'infra' : 'veltriq';
    return (
      <div className="bg-slate-50 border border-slate-200 p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Enquiry received and routed
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Your message has been delivered directly to{' '}
              <span className="font-semibold text-slate-900">{submittedInfo.routedTo}</span>.
            </p>
          </div>
        </div>

        <div className="py-3 px-4 bg-white border border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
          <span>Reference ID</span>
          <span className="font-mono-tabular font-semibold text-slate-900">
            {submittedInfo.id}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={buildWhatsAppUrl(
              waTarget,
              `Hello ${submittedInfo.routedTo}, I just submitted enquiry reference ${submittedInfo.id} on the ASJ Group website.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 text-xs font-semibold border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Follow Up on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedInfo(null);
              if (onSuccessDone) onSuccessDone();
            }}
            className="px-4 py-2.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          >
            {onSuccessDone ? 'Done' : 'Send Another Enquiry'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Smart Division Auto-Routing Notice */}
      <div
        className={`px-4 py-3 text-xs border flex flex-wrap items-center justify-between gap-2 ${
          effectiveDivision === 'veltriq'
            ? 'bg-sky-50 border-sky-200 text-sky-900'
            : effectiveDivision === 'infra'
              ? 'bg-orange-50 border-orange-200 text-orange-950'
              : 'bg-slate-50 border-slate-200 text-slate-800'
        }`}
      >
        <span>Smart routing destination</span>
        <span className="font-semibold">{routedTo}</span>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-type">
            Enquiry Type
          </label>
          <select
            id="enq-type"
            value={enquiryType}
            onChange={(e) => {
              const next = e.target.value as EnquiryType;
              setEnquiryType(next);
              if (next === 'Software Demo') setDivision('veltriq');
              if (next === 'Project Quotation') setDivision('infra');
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-division">
            Business Division
          </label>
          <select
            id="enq-division"
            value={effectiveDivision}
            onChange={(e) => {
              const nextDivision = e.target.value as GroupDivisionKey;
              setDivision(nextDivision);
              if (enquiryType === 'Software Demo' && nextDivision !== 'veltriq') {
                setEnquiryType('General Enquiry');
              } else if (enquiryType === 'Project Quotation' && nextDivision !== 'infra') {
                setEnquiryType('General Enquiry');
              }
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
          >
            <option value="group">ASJ Group Corporate</option>
            <option value="veltriq">ASJ Veltriq Technologies Pvt Ltd</option>
            <option value="infra">ASJ Infraprojects</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-name">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            maxLength={FIELD_LIMITS.nameMax}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-email">
            Work Email *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            maxLength={FIELD_LIMITS.emailMax}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organization.com"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-phone">
            Phone Number
          </label>
          <input
            id="enq-phone"
            type="tel"
            maxLength={FIELD_LIMITS.phoneMax}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-org">
            Organization / Institution
          </label>
          <input
            id="enq-org"
            type="text"
            maxLength={FIELD_LIMITS.orgMax}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company, school, or agency"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-subject">
          Subject
        </label>
        <input
          id="enq-subject"
          type="text"
          maxLength={FIELD_LIMITS.subjectMax}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Brief summary of your requirement"
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1.5" htmlFor="enq-message">
          Project or Enquiry Details *
        </label>
        <textarea
          id="enq-message"
          rows={compact ? 4 : 5}
          required
          maxLength={FIELD_LIMITS.messageMax}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share scope, expected timeline, campus size, or project location..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 text-slate-900 resize-y"
        />
      </div>

      {error && (
        <div role="alert" className="px-4 py-3 text-xs font-medium bg-red-50 border border-red-200 text-red-800">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className={`px-6 py-3 text-sm font-semibold transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer ${submitBtnClass}`}
        >
          {submitting ? 'Routing Enquiry...' : 'Submit Enquiry'}
        </button>
        <span className="text-xs text-slate-500">
          Average response within 1 business day.
        </span>
      </div>
    </form>
  );
}

interface ContactPageProps {
  prefill?: EnquiryPrefill | null;
}

export function ContactPage({ prefill }: ContactPageProps) {
  return (
    <div className="w-full bg-white text-slate-900">
      <section className="bg-slate-950 text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-medium text-slate-400">Contact ASJ Group</div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Direct access to both business desks.
            </h1>
          </div>
          <div className="lg:col-span-5 text-[15px] text-slate-300 leading-relaxed">
            Our smart enquiry system automatically routes software demos to ASJ Veltriq
            Technologies Pvt Ltd and contracting quotations to ASJ Infraprojects.
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
              Send an Enquiry
            </h2>
            <SmartEnquiryForm prefill={prefill} />
          </div>

          <div className="lg:col-span-5 space-y-8 lg:pt-12">
            <div className="border-t border-slate-200 pt-6 space-y-3">
              <div className="text-xs font-semibold text-sky-700">ASJ Veltriq Technologies Pvt Ltd</div>
              <a
                href="mailto:sale@asjgroup.co.in"
                className="text-sm text-slate-700 hover:text-sky-800 flex items-center gap-2.5 transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>sale@asjgroup.co.in</span>
              </a>
              <a
                href="tel:+917776081234"
                className="text-sm text-slate-700 hover:text-sky-800 flex items-center gap-2.5 tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONTACTS.veltriq.display}</span>
              </a>
              <a
                href={buildWhatsAppUrl('veltriq')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-900 pt-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Veltriq Desk</span>
              </a>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-3">
              <div className="text-xs font-semibold text-orange-700">ASJ Infraprojects</div>
              <a
                href="mailto:a.s.j.infraprojects9@gmail.com"
                className="text-sm text-slate-700 hover:text-orange-800 flex items-center gap-2.5 transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>a.s.j.infraprojects9@gmail.com</span>
              </a>
              <a
                href="tel:+917776081234"
                className="text-sm text-slate-700 hover:text-orange-800 flex items-center gap-2.5 tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONTACTS.infra.display}</span>
              </a>
              <a
                href={INFRA_SECONDARY_PHONE.href}
                className="text-sm text-slate-700 hover:text-orange-800 flex items-center gap-2.5 tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{INFRA_SECONDARY_PHONE.display}</span>
              </a>
              <a
                href={buildWhatsAppUrl('infra')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-orange-700 hover:text-orange-900 pt-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Infraprojects Desk</span>
              </a>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-3">
              <div className="text-xs font-semibold text-slate-900">Office Locations</div>
              <div className="text-sm text-slate-600 flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-slate-900">Hadapsar Office</div>
                  <div>J-311, Mega Center, Hadapsar, Pune 411028</div>
                </div>
              </div>
              <div className="text-sm text-slate-600 flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-slate-900">Mundhawa Office</div>
                  <div>#211, Level 1, Datta Chowk Road, Mundhawa, Pune 411036</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
