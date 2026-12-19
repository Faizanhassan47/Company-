import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../../components/seo/SEOHead';
import { buildFaqSchema, HOME_FAQS } from '../../data/aiSeo';
import { COMPANY_CONTACT, ENGAGEMENT_MODELS, TECH_EXPERTISE, TRUST_QUOTES } from '../../data/company';
import { ProjectPoster } from '../../components/studio/ProjectPosters';
import { ClipReveal, Enter, FadeIn, Magnetic, Parallax } from '../../components/motion/Motion';
import { trackEvent } from '../../utils/analytics';
import { isShownInShowcase } from '../WorkPage/showcase';
import './HomePage.css';

const VISIBLE_HOME_FAQS = HOME_FAQS.slice(0, 8);

const FEATURED_ALL = [
  {
    slug: 'glucotrack-cgm',
    name: 'Circle CGM',
    line: 'CGM patient app, BLE sensors, Family Circle sharing, and admin portal.',
    tag: 'Healthcare · IoT'
  },
  {
    slug: 'citi-books-platform',
    name: 'Citi Books',
    line: 'Bookstore catalog, search, cart, checkout, and responsive storefront.',
    tag: 'Ecommerce · WordPress'
  },
  {
    slug: 'islamabad-prime-builders',
    name: 'Islamabad Prime Builders',
    line: 'Public real-estate site plus installment and collections operations system.',
    tag: 'Real estate · ERP'
  },
  {
    slug: 'quran-ayat-app',
    name: 'Ayat',
    line: 'Quran reading, recitation, and prayer times in a mobile application.',
    tag: 'Mobile · Lifestyle'
  }
] as const;

const FEATURED = FEATURED_ALL.filter(item => isShownInShowcase(item.slug));

type FeaturedProject = (typeof FEATURED_ALL)[number];

const HomeSelectedWork: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<FeaturedProject['slug']>(FEATURED[0]?.slug ?? FEATURED_ALL[0].slug);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const offsetRef = useRef(0);

  const active = useMemo(
    () => FEATURED.find(item => item.slug === activeSlug) ?? FEATURED[0],
    [activeSlug]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      if (!last) last = now;
      const delta = Math.min(now - last, 32);
      last = now;

      if (!pausedRef.current) {
        const speed = window.matchMedia('(max-width: 640px)').matches ? 0.32 : 0.45;
        offsetRef.current += speed * (delta / 16.67);
        const loopWidth = track.scrollWidth / 2;
        if (loopWidth > 0 && offsetRef.current >= loopWidth) {
          offsetRef.current -= loopWidth;
        }
        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const renderRailSet = (setKey: string, hidden?: boolean) => (
    <div
      key={setKey}
      className="home-work-rail-set"
      aria-hidden={hidden ? true : undefined}
    >
      {FEATURED.map(item => (
        <button
          key={`${setKey}-${item.slug}`}
          type="button"
          className={`home-work-card${item.slug === activeSlug ? ' is-active' : ''}`}
          onClick={() => setActiveSlug(item.slug)}
          aria-pressed={item.slug === activeSlug}
          tabIndex={hidden ? -1 : undefined}
        >
          <div className="home-work-media">
            <ProjectPoster slug={item.slug} />
          </div>
          <span>{item.tag}</span>
          <h3>{item.name}</h3>
          <p>{item.line}</p>
        </button>
      ))}
    </div>
  );

  return (
    <div className="home-selected-work">
      <FadeIn>
        <Link to={`/work/${active.slug}`} className="home-feature" key={active.slug}>
          <ClipReveal className="home-feature-media">
            <ProjectPoster slug={active.slug} priority />
          </ClipReveal>
          <div className="home-feature-copy">
            <span>{active.tag}</span>
            <h3>{active.name}</h3>
            <p>{active.line}</p>
            <em>
              View case study
              <ArrowUpRight size={16} aria-hidden="true" />
            </em>
          </div>
        </Link>
      </FadeIn>

      <div
        className="home-work-rail"
        aria-label="Browse all selected projects"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          pausedRef.current = false;
        }}
      >
        <div className="home-work-rail-track" ref={trackRef}>
          {renderRailSet('a')}
          {renderRailSet('b', true)}
        </div>
      </div>
    </div>
  );
};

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
      { label: 'Warehouse & GRN', to: '/services/warehouse-management-systems' },
      { label: 'SAP Business One', to: '/services/sap-business-one-integration' },
      { label: 'ERP & Operations', to: '/services/erp-operations-software' },
      { label: 'Dashboards & Tools', to: '/services/internal-tools-dashboards' }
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
  { title: 'Discovery', text: 'Review the problem, users, current tools, and what "done" means for the first release.' },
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
    title: 'SAP Business One integrations for operational apps',
    href: '/insights/how-sap-business-one-integrations-connect-operational-applications',
    text: 'Service Layer, DI API, and patterns that keep the live ERP responsive.'
  },
  {
    title: 'How to build a dashboard from SQL Server data',
    href: '/insights/building-operational-dashboards-with-sql-server-data',
    text: 'Read replicas, views, and caching for live operational monitors.'
  }
] as const;

export const HomePage: React.FC = () => {
  useEffect(() => {
    const href = '/images/marketing/hero/software-workspace-editorial-960.webp';
    let link = document.head.querySelector<HTMLLinkElement>('link[data-home-lcp]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.type = 'image/webp';
      link.setAttribute('data-home-lcp', 'true');
      document.head.appendChild(link);
    }
    link.href = href;
    return () => {
      link?.remove();
    };
  }, []);

  return (
    <main className="home-page corp-home" id="main-content">
      <SEOHead
        title="Tekmora Solutions | Warehouse Automation & SAP B1 Integration"
        description="Tekmora Solutions: warehouse GRN automation, SAP Business One integrations, and custom software for operations teams. www.tekmorasolution.com"
        canonical="https://www.tekmorasolution.com/"
        jsonLd={buildFaqSchema(VISIBLE_HOME_FAQS)}
      />

      <section className="home-hero">
        <div className="home-hero-mesh" aria-hidden="true" />
        <div className="home-hero-glow" aria-hidden="true" />

        <div className="container home-hero-center">
          <Enter delay={0.05}>
            <p className="home-hero-brand" aria-label="Tekmora Solutions">
              tekmora<span>.</span>
            </p>
          </Enter>
          <Enter delay={0.16}>
            <h1>
              Custom software development company for{' '}
              <span className="home-hero-accent">warehouse, field-service and operations teams</span>
            </h1>
          </Enter>
          <Enter delay={0.28}>
            <p className="home-hero-lede">
              Tekmora Solutions designs and builds warehouse receiving workflows, SAP Business One operational integrations, and business systems around how organisations actually work from dock floors and plant dashboards to field apps and SaaS platforms.
            </p>
          </Enter>
          <Enter delay={0.38}>
            <div className="home-hero-actions">
              <Magnetic>
                <Link
                  to="/contact?type=Not%20sure%20yet"
                  className="corp-btn"
                  onClick={() => trackEvent('home_cta_click', 'conversion', 'discuss_project')}
                >
                  Start a Project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  to="/contact"
                  className="corp-btn-ghost home-hero-ghost"
                  onClick={() => trackEvent('home_cta_click', 'conversion', 'contact_us')}
                >
                  Contact Us
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </Magnetic>
            </div>
          </Enter>
        </div>

        <div className="home-hero-rail" aria-hidden="true">
          <div className="home-hero-rail-track">
            <figure className="home-hero-shot home-hero-shot--tall">
              <Parallax strength={36}>
                <img
                  src="/images/marketing/hero/software-workspace-editorial-960.webp"
                  srcSet="/images/marketing/hero/software-workspace-editorial-640.webp 640w, /images/marketing/hero/software-workspace-editorial-960.webp 960w, /images/marketing/hero/software-workspace-editorial.webp 1200w"
                  sizes="(max-width: 640px) 58vw, (max-width: 1100px) 30vw, 320px"
                  alt=""
                  width={960}
                  height={720}
                  fetchPriority="high"
                  decoding="async"
                />
              </Parallax>
            </figure>
            <figure className="home-hero-shot home-hero-shot--center">
              <Parallax strength={24}>
                <img
                  src="/images/marketing/hero/engineering-team-collaboration-960.webp"
                  srcSet="/images/marketing/hero/engineering-team-collaboration-640.webp 640w, /images/marketing/hero/engineering-team-collaboration-960.webp 960w, /images/marketing/hero/engineering-team-collaboration.webp 1200w"
                  sizes="(max-width: 640px) 58vw, (max-width: 1100px) 34vw, 380px"
                  alt=""
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </Parallax>
            </figure>
            <figure className="home-hero-shot home-hero-shot--tall">
              <Parallax strength={40}>
                <img
                  src="/images/marketing/hero/team-workspace-natural-light-960.webp"
                  srcSet="/images/marketing/hero/team-workspace-natural-light-640.webp 640w, /images/marketing/hero/team-workspace-natural-light-960.webp 960w, /images/marketing/hero/team-workspace-natural-light.webp 1200w"
                  sizes="(max-width: 640px) 58vw, (max-width: 1100px) 30vw, 320px"
                  alt=""
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </Parallax>
            </figure>
          </div>
          <div className="home-hero-rail-fade" />
        </div>
      </section>

      <section className="home-work section">
        <div className="container">
          <FadeIn>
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
          </FadeIn>

          <HomeSelectedWork />
        </div>
      </section>

      <section className="home-capabilities section section-border-top">
        <div className="container">
          <FadeIn>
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
          </FadeIn>

          <div className="home-cap-list">
            {CAPABILITY_GROUPS.map((group, index) => (
              <FadeIn key={group.title} delay={index * 0.06}>
                <article className={`home-cap-row${index % 2 === 1 ? ' home-cap-row--alt' : ''}`}>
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
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="home-industries section section-border-top">
        <div className="container">
          <FadeIn>
            <div className="section-head">
              <div>
                <p className="corp-kicker">Industries</p>
                <h2>Sectors supported by shipped work.</h2>
              </div>
              <Link to="/industries" className="corp-text-link">
                All industries
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="home-industries-grid">
              {INDUSTRIES.map(item => (
                <Link key={item.to} to={item.to} className="home-industry">
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                  <span className="home-industry-link">
                    Explore
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="home-trust section section-border-top">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="corp-kicker">Trust signals</p>
              <h2>What delivery looks like in practice.</h2>
              <p className="section-lede">
                Short notes drawn from shipped project write-ups not invented star ratings.
              </p>
            </div>
          </div>
          <div className="home-trust-grid">
            {TRUST_QUOTES.map((item, index) => (
              <FadeIn key={item.project} delay={index * 0.06}>
                <blockquote className="home-trust-card">
                  <p>"{item.quote}"</p>
                  <footer>
                    <cite>{item.role}</cite>
                    <span>{item.project}</span>
                  </footer>
                </blockquote>
              </FadeIn>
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
                Fixed-scope projects, ongoing retainers, and white-label capacity for agencies pick the model that matches the work.
              </p>
            </div>
            <Link to="/agency-partners" className="corp-text-link">
              Agency partnerships
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="home-engagement-grid">
            {ENGAGEMENT_MODELS.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.06}>
                <article>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </FadeIn>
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
            {STANDARDS.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.05}>
                <article>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </FadeIn>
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
              <FadeIn key={step.title} as="li" delay={index * 0.05}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </FadeIn>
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
            {VISIBLE_HOME_FAQS.map(item => (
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
