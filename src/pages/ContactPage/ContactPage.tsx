import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { SEOHead } from '../../components/seo/SEOHead';
import { trackEvent } from '../../utils/analytics';
import { env } from '@/config/env';
import { COMPANY_CONTACT } from '../../data/company';
import { Reveal } from '../../components/studio/StudioMotion';
import { matchContactNeed } from '../../utils/copyFormat';
import './ContactPage.css';

const NEEDS = [
  'Custom software or web application',
  'Mobile application',
  'SaaS product',
  'UI/UX design',
  'Existing system or integration',
  'Not sure yet'
];

const STAGES = [
  'Exploring an idea',
  'Planning requirements',
  'Already have a product'
];

const BUDGETS = [
  'Not sure yet',
  'Under $500',
  '$500 — $1,000',
  '$1,000 — $2,000',
  '$2,000 — $4,000',
  '$4,000 — $5,000',
  '$5,000+'
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const budgetParam = searchParams.get('budget');
  const typeParam = searchParams.get('type');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    need: matchContactNeed(typeParam, NEEDS),
    projectStage: '',
    budget: budgetParam && BUDGETS.includes(budgetParam) ? budgetParam : '',
    description: '',
    website: '' // honeypot — must stay empty
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const matchedNeed = matchContactNeed(typeParam, NEEDS);
    const matchedBudget = budgetParam && BUDGETS.includes(budgetParam) ? budgetParam : '';
    setFormData(current => ({
      ...current,
      need: matchedNeed || current.need,
      budget: matchedBudget || current.budget
    }));
  }, [typeParam, budgetParam]);

  const update = (key: keyof typeof formData, value: string) => {
    setFormData(current => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website) {
      setIsSubmitted(true);
      return;
    }
    if (!formData.name || !formData.email || !formData.description) {
      setErrorMessage('Please fill in your name, email, and a short description of the project.');
      return;
    }
    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: formData.name,
      email: formData.email.trim(),
      company: formData.company || 'Not specified',
      projectType: formData.need || 'Not sure yet',
      projectStage: formData.projectStage || 'Not specified',
      budget: formData.budget || 'Not sure yet',
      details: formData.description,
      _gotcha: formData.website,
      _subject: `New Project Inquiry: ${formData.need || 'General'} from ${formData.name}`
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });

      let apiError = '';
      try {
        const body = await response.json() as { error?: string; success?: boolean };
        if (!response.ok) apiError = body.error || '';
      } catch {
        // Non-JSON error body — fall through to generic message
      }

      if (!response.ok) {
        setErrorMessage(
          apiError ||
            'The contact service is temporarily unavailable. Please email info@tekmorasolution.com.'
        );
        return;
      }

      setIsSubmitted(true);
      trackEvent('contact_form_submit', 'conversion', formData.need || 'general');
    } catch {
      setErrorMessage('Network error occurred while submitting. Please email us directly at info@tekmorasolution.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page" id="main-content">
      <SEOHead
        title="Contact Tekmora Solutions — Discuss Your Project"
        description="Tell Tekmora Solutions what you’re planning. Share a short project description and we’ll review the requirements and discuss possible next steps."
        canonical="https://www.tekmorasolution.com/contact"
      />

      <section className="contact-layout">
        <div className="container contact-grid">
          <Reveal aboveFold>
            <p className="studio-kicker">Contact</p>
            <h1>Let’s talk about your project.</h1>
            <p className="studio-lead">
              Tell us what you’re planning, what you’re trying to solve, or what needs improvement in your existing software. You don’t need a complete technical specification to start the conversation.
            </p>

            <div className="contact-next">
              <h2>What happens after you inquire</h2>
              <ol>
                <li>We review the requirements and any links or documents you share.</li>
                <li>If the project appears suitable, we arrange a discussion.</li>
                <li>We agree on scope and next steps before providing a proposal.</li>
              </ol>
              <p>You do not need a complete specification to start. A clear description of the problem and users is enough.</p>
            </div>

            <ul className="contact-facts">
              <li>
                <Mail size={16} />
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  onClick={() => trackEvent('contact_email_click', 'conversion', 'mailto')}
                >
                  {COMPANY_CONTACT.email}
                </a>
              </li>
              {COMPANY_CONTACT.phone ? (
                <li>
                  <a
                    href={`tel:${COMPANY_CONTACT.phoneTel}`}
                    onClick={() => trackEvent('contact_phone_click', 'conversion', 'tel')}
                  >
                    {COMPANY_CONTACT.phone}
                  </a>
                </li>
              ) : null}
              {COMPANY_CONTACT.location ? <li>{COMPANY_CONTACT.location}</li> : null}
              <li>
                <a
                  href={COMPANY_CONTACT.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('contact_linkedin_click', 'engagement', 'linkedin')}
                >
                  Company LinkedIn
                </a>
              </li>
            </ul>
          </Reveal>

          <aside className="contact-aside">
            <div className="aside-card">
              <h2>Share your project details</h2>
              <p className="form-helper">A short description is enough to get started. Include any useful links, documents, or deadlines you already have. We aim to reply within one business day.</p>
              {isSubmitted ? (
                <div className="contact-success" role="status">
                  <CheckCircle2 size={32} />
                  <p>Thanks. We’ll review your note and aim to reply to {formData.email} within one business day.</p>
                  <button type="button" className="studio-btn-ghost" onClick={() => setIsSubmitted(false)}>Send another note</button>
                </div>
              ) : (
                <form id="project-inquiry" className="inquiry-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-honeypot" aria-hidden="true">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={e => update('website', e.target.value)}
                      />
                    </label>
                  </div>
                  <div className="form-two">
                    <label>
                      Full name
                      <input id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={e => update('name', e.target.value)} placeholder="Your name" required />
                    </label>
                    <label>
                      Work email
                      <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" value={formData.email} onChange={e => update('email', e.target.value)} placeholder="you@company.com" required />
                    </label>
                  </div>
                  <label>
                    Company or organization (optional)
                    <input name="company" autoComplete="organization" value={formData.company} onChange={e => update('company', e.target.value)} placeholder="Company name" />
                  </label>
                  <label>
                    What do you need?
                    <select value={formData.need} onChange={e => update('need', e.target.value)}>
                      <option value="">Select an option</option>
                      {NEEDS.map(option => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                  <label>
                    What stage is the project at?
                    <select value={formData.projectStage} onChange={e => update('projectStage', e.target.value)}>
                      <option value="">Select an option</option>
                      {STAGES.map(option => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                  <label>
                    Estimated budget (optional)
                    <select value={formData.budget} onChange={e => update('budget', e.target.value)}>
                      <option value="">Select an option</option>
                      {BUDGETS.map(option => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                  <label>
                    Tell us about your project
                    <textarea rows={4} value={formData.description} onChange={e => update('description', e.target.value)} placeholder="What you’re trying to build or improve, who will use it, and any constraints you already know." required />
                  </label>
                  {errorMessage && (
                    <p className="form-error" role="alert"><AlertCircle size={16} /> {errorMessage}</p>
                  )}
                  <button type="submit" className="studio-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending…' : 'Discuss Your Project'} <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
            <div className="aside-card aside-call">
              <Calendar size={18} />
              <h2>{env.calendarUrl ? 'Schedule a discovery call' : 'Prefer a call?'}</h2>
              <p>
                {env.calendarUrl
                  ? 'Book a short discovery call based on available time slots. Bring a brief description of the project — a full specification is not required.'
                  : 'Request a short call and we’ll arrange a time to discuss requirements and next steps.'}
              </p>
              {env.calendarUrl ? (
                <a
                  className="studio-btn"
                  href={env.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('contact_schedule_click', 'conversion', 'discovery_call')}
                >
                  Schedule a Discovery Call <ArrowRight size={16} />
                </a>
              ) : (
                <a
                  className="studio-btn-ghost"
                  href="mailto:info@tekmorasolution.com?subject=Project%20call%20request"
                  onClick={() => trackEvent('contact_call_request', 'conversion', 'request_call')}
                >
                  Request a Call <ArrowRight size={16} />
                </a>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
