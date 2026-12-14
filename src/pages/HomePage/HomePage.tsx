import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../../components/seo/SEOHead';
import { buildFaqSchema, HOME_FAQS } from '../../data/aiSeo';
import { COMPANY_CONTACT, ENGAGEMENT_MODELS, TECH_EXPERTISE, TRUST_QUOTES } from '../../data/company';
import { ProjectPoster } from '../../components/studio/ProjectPosters';
import { trackEvent } from '../../utils/analytics';
import './HomePage.css';

const FEATURED = [
  {
    slug: 'warehouse-grn-automation',
    name: 'Warehouse GRN',
    line: 'Receiving workflow with document intake, PO matching, exceptions, and ERP commit.',
    tag: 'Warehouse · ERP'
  },
  {
    slug: 'dome-enterprise',
    name: 'DOME',
    line: 'Internal product: operations workflows, permissions, audit trails, and reporting.',
    tag: 'Internal product'
  },
  {
    slug: 'sap-b1-production-dashboard',
    name: 'Production Dashboard',
    line: 'Production and inventory visibility pulled from the plant ERP into one operating view.',
    tag: 'Manufacturing'
  },
  {
    slug: 'matrix-field-service',
    name: 'Matrix',
    line: 'Offline-first field service app for jobs, evidence capture, and sync.',
    tag: 'Field service'
  }
] as const;

const CAPABILITY_GROUPS = [
  {
    title: 'Product Engineering',
    text: 'Applications and platforms built around product requirements, users, and release cadence.',
    links: [
      { label: 'Custom Software', to: '/services/custom-software-development' },
      { label: 'SaaS Development', to: '/services/saas-engineering-modernization' },
      { label: 'Mobile Apps', to: '/services/mobile-app-development' },
      { label: 'Web Applications', to: '/services/web-application-development' }
    ]
  },
  {
    title: 'Enterprise Solutions',
    text: 'Operational systems that centralize workflows, inventory, approvals, and reporting.',
    links: [
      { label: 'ERP & Operations', to: '/services/erp-operations-software' },
      { label: 'Warehouse Software', to: '/services/warehouse-management-systems' },
      { label: 'Dashboards & Tools', to: '/services/internal-tools-dashboards' },
      { label: 'Integrations', to: '/services/api-integration' }
    ]
  },
  {
    title: 'Digital Experiences',
    text: 'Customer-facing sites and stores with maintainable editing and practical integrations.',
    links: [
      { label: 'WordPress', to: '/services/wordpress-development' },
      { label: 'Shopify', to: '/services/shopify-development' },
      { label: 'UI/UX Design', to: '/services/ui-ux-product-design' }
    ]
  },
  {
    title: 'Specialist Engineering',
    text: 'Focused work on automation, security models, APIs, and production hardening.',
    links: [
      { label: 'AI & Automation', to: '/services/ai-integration-workflow-automation' },
      { label: 'Security & Auth', to: '/services/security-auth-multitenant' },
      { label: 'Production Hardening', to: '/services/production-hardening-code-rescue' }
    ]
  }
] as const;

const INDUSTRIES = [
  { label: 'Manufacturing', to: '/industries/manufacturing', text: 'Production visibility and ERP-connected plant workflows.' },
  { label: 'Warehouse & Logistics', to: '/industries/warehouse-logistics', text: 'Receiving, inventory accuracy, and dock-to-stock processes.' },
  { label: 'Field Services', to: '/industries/field-services', text: 'Offline-capable job apps for remote maintenance work.' },
  { label: 'Ecommerce', to: '/industries/ecommerce', text: 'Storefronts and operational connections around online sales.' }
] as const;

const STANDARDS = [
  { title: 'Maintainable architecture', text: 'Clear module boundaries and data models that support change after launch.' },
  { title: 'Software security', text: 'Authentication, roles, and access controls designed into the product—not bolted on later.' },
  { title: 'Performance', text: 'Practical budgets for load times, queries, and high-traffic workflows.' },
  { title: 'Integration reliability', text: 'Idempotent APIs, retries, and failure handling when systems exchange data.' },
  { title: 'Testing', text: 'Validation against real operating scenarios, permissions, and edge cases.' },
  { title: 'Documentation & handover', text: 'Enough structure and documentation for ownership after delivery.' }
] as const;

const PROCESS = [
  { title: 'Discovery', text: 'Review the problem, users, current tools, and what “done” means for the first release.' },
  { title: 'Planning', text: 'Agree features, integrations, milestones, and decision ownership before build expands.' },
  { title: 'Design & development', text: 'Build in visible increments with technical decisions tied to agreed requirements.' },
  { title: 'Testing', text: 'Validate workflows, permissions, edge cases, and integrations against operating scenarios.' },
  { title: 'Deployment & support', text: 'Ship with documentation, knowledge transfer, and a clear path for fixes or next-phase work.' }
] as const;

const INSIGHTS = [
  {
    title: 'Evaluate a software company without public reviews',
    href: '/insights/how-to-evaluate-a-software-company-without-public-reviews',
    text: 'What to ask when case studies and process matter more than star ratings.'
  },
  {
    title: 'How to plan a warehouse management system',
    href: '/insights/how-to-plan-a-warehouse-management-system',
    text: 'Receiving, inventory accuracy, and the workflows a WMS has to support.'
  },
  {
    title: 'How to plan a business dashboard',
    href: '/insights/how-to-plan-a-business-dashboard',
    text: 'Decide users, decisions, and data sources before building charts.'
  }
] as const;

export const HomePage: React.FC = () => {
  return (
    <main className="home-page corp-home" id="main-content">
      <SEOHead
        title="Tekmora Solutions | Custom Software Development Company"
        description="Custom software development company for warehouse, field-service and operations teams. Web apps, mobile, SaaS, ERP systems and integrations."
        canonical="https://www.tekmorasolution.com/"
        jsonLd={buildFaqSchema(HOME_FAQS)}
      />

      <section className="home-hero">
        <div className="home-hero-mesh" aria-hidden="true" />
        <div className="home-hero-glow" aria-hidden="true" />

        <div className="container home-hero-center">
          <p className="home-hero-brand" aria-label="Tekmora">
            tekmora<span>.</span>
          </p>
          <h1>
            Custom software development company for{' '}
            <span className="home-hero-accent">warehouse, field-service and operations teams</span>
          </h1>
          <p className="home-hero-lede">
            Tekmora designs and builds business systems, digital products and integrations around how your organisation actually works — from receiving floors and plant dashboards to field apps and SaaS platforms.
          </p>
          <div className="home-hero-actions">
            <Link
              to="/contact?type=Not%20sure%20yet"
              className="corp-btn"
              onClick={() => trackEvent('home_cta_click', 'conversion', 'discuss_project')}
            >
              Start a Project
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="corp-btn-ghost home-hero-ghost"
              onClick={() => trackEvent('home_cta_click', 'conversion', 'contact_us')}
            >
              Contact Us
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="home-hero-rail" aria-hidden="true">
          <div className="home-hero-rail-track">
            <figure className="home-hero-shot home-hero-shot--edge home-hero-shot--tall">
              <img
                src="/images/marketing/hero/software-workspace-editorial.webp"
                alt=""
                width={800}
                height={1100}
                fetchPriority="high"
              />
            </figure>
            <figure className="home-hero-shot home-hero-shot--mid">
              <img
                src="/images/marketing/hero/engineering-team-collaboration.webp"
                alt=""
                width={1200}
                height={900}
                loading="lazy"
              />
            </figure>
            <figure className="home-hero-shot home-hero-shot--center">
              <img
                src="/images/marketing/hero/collaboration-planning-board.webp"
                alt=""
                width={1200}
                height={900}
                loading="lazy"
              />
            </figure>
            <figure className="home-hero-shot home-hero-shot--mid">
              <img
                src="/images/marketing/hero/team-workspace-natural-light.webp"
                alt=""
                width={1800}
                height={1200}
                loading="lazy"
              />
            </figure>
            <figure className="home-hero-shot home-hero-shot--edge home-hero-shot--tall">
              <img
                src="/images/marketing/hero/workshop-collaboration.webp"
                alt=""
                width={1200}
                height={900}
                loading="lazy"
              />
            </figure>
          </div>
          <div className="home-hero-rail-fade" />
        </div>
      </section>

      <section className="home-work section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Selected work</p>
              <h2>Projects that show how the software is used.</h2>
            </div>
            <Link to="/work" className="corp-text-link">
              View all projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <Link to={`/work/${FEATURED[0].slug}`} className="home-feature">
            <div className="home-feature-media">
              <ProjectPoster slug={FEATURED[0].slug} priority />
            </div>
            <div className="home-feature-copy">
              <span>{FEATURED[0].tag}</span>
              <h3>{FEATURED[0].name}</h3>
              <p>{FEATURED[0].line}</p>
              <em>
                View case study
                <ArrowUpRight size={16} aria-hidden="true" />
              </em>
            </div>
          </Link>

          <div className="home-work-grid">
            {FEATURED.slice(1).map(item => (
              <Link key={item.slug} to={`/work/${item.slug}`} className="home-work-card">
                <div className="home-work-media">
                  <ProjectPoster slug={item.slug} />
                </div>
                <span>{item.tag}</span>
                <h3>{item.name}</h3>
                <p>{item.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-capabilities section section-border-top">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Engineering capabilities</p>
              <h2>What we design and build.</h2>
              <p className="section-lede">
                Organised by the kind of product or system you need—not by buzzwords.
              </p>
            </div>
            <Link to="/services" className="corp-text-link">
              All services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="home-cap-list">
            {CAPABILITY_GROUPS.map((group, index) => (
              <article key={group.title} className={`home-cap-row${index % 2 === 1 ? ' home-cap-row--alt' : ''}`}>
                <div className="home-cap-intro">
                  <h3>{group.title}</h3>
                  <p>{group.text}</p>
                </div>
                <ul>
                  {group.links.map(link => (
                    <li key={link.to}>
                      <Link to={link.to}>
                        {link.label}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-industries section section-border-top">
        <div className="container">
          <p className="corp-kicker">Industries</p>
          <h2>Sectors supported by shipped work.</h2>
          <div className="home-industries-grid">
            {INDUSTRIES.map(item => (
              <Link key={item.to} to={item.to} className="home-industry">
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-trust section section-border-top">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Trust signals</p>
              <h2>What delivery looks like in practice.</h2>
              <p className="section-lede">
                Short notes drawn from shipped project write-ups — not invented star ratings.
              </p>
            </div>
          </div>
          <div className="home-trust-grid">
            {TRUST_QUOTES.map(item => (
              <blockquote key={item.project} className="home-trust-card">
                <p>“{item.quote}”</p>
                <footer>
                  <cite>{item.role}</cite>
                  <span>{item.project}</span>
                </footer>
              </blockquote>
            ))}
          </div>
          <ul className="home-trust-contact">
            <li>
              <a href={`mailto:${COMPANY_CONTACT.email}`}>{COMPANY_CONTACT.email}</a>
            </li>
            {COMPANY_CONTACT.phone ? (
              <li>
                <a href={`tel:${COMPANY_CONTACT.phoneTel}`}>{COMPANY_CONTACT.phone}</a>
              </li>
            ) : null}
            {COMPANY_CONTACT.location ? <li>{COMPANY_CONTACT.location}</li> : null}
            <li>
              <a href={COMPANY_CONTACT.linkedInUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="home-engagement section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Engagement models</p>
              <h2>How teams usually work with us.</h2>
              <p className="section-lede">
                Fixed-scope projects, ongoing retainers, and white-label capacity for agencies — pick the model that matches the work.
              </p>
            </div>
            <Link to="/agency-partners" className="corp-text-link">
              Agency partnerships
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="home-engagement-grid">
            {ENGAGEMENT_MODELS.map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-standards section">
        <div className="container">
          <div className="section-head section-head--dark">
            <div>
              <p className="corp-kicker corp-kicker--on-dark">Engineering standards</p>
              <h2>How we keep systems usable after launch.</h2>
            </div>
          </div>
          <div className="home-standards-grid">
            {STANDARDS.map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-process section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Development process</p>
              <h2>A clear path from brief to handover.</h2>
            </div>
            <Link to="/workflow" className="corp-text-link">
              Full workflow
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ol className="home-process-list">
            {PROCESS.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-about section section-border-top">
        <div className="container home-about-grid">
          <div>
            <p className="corp-kicker">Company</p>
            <h2>Software engineering for how the business actually runs.</h2>
            <p>
              Tekmora Solutions designs and develops custom software for organisations that need systems fitted to their processes—operations platforms, warehouse workflows, field apps, SaaS products, and the integrations that connect them.
            </p>
            <Link to="/about" className="corp-text-link">
              About Tekmora
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="home-tech">
            <p className="corp-kicker">Stack we ship with</p>
            <ul>
              {TECH_EXPERTISE.map(item => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-insights section section-border-top">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Insights</p>
              <h2>Practical writing on planning and delivery.</h2>
            </div>
            <Link to="/insights" className="corp-text-link">
              All articles
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="home-insights-grid">
            {INSIGHTS.map(item => (
              <Link key={item.href} to={item.href} className="home-insight">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-faq section section-border-top" aria-labelledby="home-faq-title">
        <div className="container">
          <p className="corp-kicker">Common questions</p>
          <h2 id="home-faq-title">What companies usually ask before starting.</h2>
          <div className="home-faq-list">
            {HOME_FAQS.slice(0, 8).map(item => (
              <details key={item.question} className="home-faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
