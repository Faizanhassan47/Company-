import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/seo/SEOHead';
import { buildServicesItemListSchema } from '../../data/aiSeo';
import { SERVICES_DATA } from '../../data/services';
import './ServicesPage.css';

const SHOWCASE = [
  {
    code: '01',
    title: 'Custom Software Development',
    slug: 'custom-software-development',
    summary: 'Build software around the way your business operates, instead of forcing every process into an off-the-shelf product.',
    examples: 'Internal tools, dashboards, client portals, workflow systems'
  },
  {
    code: '02',
    title: 'Web Development',
    slug: 'web-application-development',
    summary: 'Develop websites and web applications that help customers, employees, and partners access the information and functionality they need.',
    examples: 'Web platforms, business websites, account portals, online applications'
  },
  {
    code: '03',
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    summary: 'Create mobile applications designed for the devices, interactions, and workflows your users depend on.',
    examples: 'Customer apps, service apps, field-work apps, mobile product interfaces'
  },
  {
    code: '04',
    title: 'SaaS Development',
    slug: 'saas-engineering-modernization',
    summary: 'Develop cloud-based software products with the features required to manage users, subscriptions, access, and everyday product operations.',
    examples: 'Multi-user platforms, subscription products, admin dashboards'
  },
  {
    code: '05',
    title: 'WordPress Development',
    slug: 'wordpress-development',
    summary: 'Custom WordPress websites, themes, plugins, and WooCommerce stores built for content editing and maintainable performance.',
    examples: 'Business sites, custom themes, WooCommerce, migrations'
  },
  {
    code: '06',
    title: 'Shopify Development',
    slug: 'shopify-development',
    summary: 'Shopify store setup, theme customization, apps, and checkout-focused ecommerce improvements.',
    examples: 'Store themes, catalogs, apps, migrations, checkout improvements'
  },
  {
    code: '07',
    title: 'Integrations & Software Engineering',
    slug: 'performance-scaling-cloud-devops',
    summary: 'Improve how your software systems exchange information and support day-to-day operations.',
    examples: 'APIs, third-party integrations, existing-system improvements, technical maintenance'
  },
  {
    code: '08',
    title: 'ERP & Operations Software',
    slug: 'erp-operations-software',
    summary: 'Custom systems that centralize orders, inventory, approvals, reporting, and day-to-day operational workflows.',
    examples: 'Operations hubs, inventory visibility, approvals, dashboards'
  },
  {
    code: '09',
    title: 'Warehouse Management Software',
    slug: 'warehouse-management-systems',
    summary: 'Custom warehouse software for receiving, GRN processing, inventory visibility, and dock-to-stock workflows.',
    examples: 'Receiving consoles, GRN automation, PO matching, inventory visibility'
  },
  {
    code: '10',
    title: 'Business Dashboards & Internal Tools',
    slug: 'internal-tools-dashboards',
    summary: 'Custom dashboards and internal tools that replace spreadsheet reporting and fragmented back-office workflows.',
    examples: 'KPI dashboards, admin consoles, approval queues, multi-source views'
  }
] as const;

const SPECIALIST_SLUGS = new Set([
  'ai-integration-workflow-automation', 'ai-agents-process-automation',
  'rag-enterprise-data-ai', 'api-stripe-integrations', 'security-auth-multitenant',
  'production-hardening-code-rescue', 'maintenance-evolution-retainers',
  'ai-customer-support-chatbots', 'web-development', 'erp-wms-development',
  'sap-b1-integration', 'data-bi-analytics', 'api-integration'
]);
const SPECIALIST_SERVICES = SERVICES_DATA.filter(service => SPECIALIST_SLUGS.has(service.slug));

function useActiveService(slugs: readonly string[]) {
  const [active, setActive] = useState(slugs[0] ?? '');

  useEffect(() => {
    const nodes = slugs
      .map(slug => document.getElementById(slug))
      .filter((node): node is HTMLElement => Boolean(node));

    if (!nodes.length) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let best = slugs[0];
        let bestRatio = -1;
        slugs.forEach(slug => {
          const ratio = ratios.get(slug) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = slug;
          }
        });
        if (bestRatio > 0) setActive(best);
      },
      { threshold: [0.15, 0.35, 0.55, 0.75], rootMargin: '-18% 0px -42% 0px' }
    );

    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [slugs]);

  return active;
}

export const ServicesPage: React.FC = () => {
  const serviceSlugs = useMemo(() => SHOWCASE.map(item => item.slug), []);
  const activeSlug = useActiveService(serviceSlugs);

  return (
    <main className="services-page" id="main-content">
      <SEOHead
        title="Software Development Services — Tekmora Solutions"
        description="Custom software, ERP, warehouse software, business dashboards, web apps, mobile apps, SaaS, WordPress, Shopify, and integrations from Tekmora Solutions."
        canonical="https://www.tekmorasolution.com/services"
        jsonLd={buildServicesItemListSchema()}
      />

      <section className="sv">
        <div className="sv-shell">
          <aside className="sv-rail" aria-label="Service index">
            <p className="sv-rail-label">/services</p>
            <nav>
              {SHOWCASE.map(item => (
                <a
                  key={item.slug}
                  href={`#${item.slug}`}
                  className={activeSlug === item.slug ? 'is-active' : undefined}
                  aria-current={activeSlug === item.slug ? 'location' : undefined}
                >
                  <span>{item.code}</span>
                  {item.title}
                </a>
              ))}
            </nav>
            <Link to="/contact" className="sv-rail-cta">
              Discuss Your Project →
            </Link>
          </aside>

          <div className="sv-main">
            <header className="sv-intro">
              <p className="sv-meta">Software development services</p>
              <h1>Software development services</h1>
              <p className="sv-lede">
                We help businesses develop digital products and software systems for specific needs. That includes building new applications from requirements, and improving existing products when workflows, integrations, or interfaces need practical changes.
              </p>
              <p className="sv-lede">
                Whether the goal is launching an application, managing internal operations, or strengthening a system already in use, we start from the problem and define a development approach that fits the constraints.
              </p>
            </header>

            <div className="sv-list">
              {SHOWCASE.map(item => (
                <article
                  className={`sv-item${activeSlug === item.slug ? ' is-active' : ''}`}
                  key={item.slug}
                  id={item.slug}
                >
                  <div className="sv-item-top">
                    <span className="sv-code">{item.code}</span>
                    <span className="sv-stack">{item.examples}</span>
                  </div>
                  <h2>
                    <Link to={`/services/${item.slug}`}>{item.title}</Link>
                  </h2>
                  <p>{item.summary}</p>
                  <Link to={`/services/${item.slug}`} className="sv-more">
                    Explore this service →
                  </Link>
                </article>
              ))}
            </div>

            <section className="sv-specialist" aria-labelledby="specialist-services-title">
              <p className="sv-meta">Specialist capabilities</p>
              <h2 id="specialist-services-title">Explore focused engineering services</h2>
              <p>For projects that need a narrower technical discipline, explore these focused service areas.</p>
              <div className="sv-specialist-links">
                {SPECIALIST_SERVICES.map(service => (
                  <Link key={service.slug} to={`/services/${service.slug}`}>
                    {service.title} <span aria-hidden="true">â†’</span>
                  </Link>
                ))}
              </div>
            </section>

            <footer className="sv-foot">
              <div>
                <p className="sv-meta">Next</p>
                <h2>Tell us what you’re planning.</h2>
                <p>
                  Share the problem, the users, and what you need the software to do. We’ll review the requirements and discuss possible next steps.
                </p>
              </div>
              <div className="sv-foot-actions">
                <Link to="/contact?type=Not%20sure%20yet" className="sv-btn">
                  Discuss Your Product Idea
                </Link>
                <Link to="/contact?type=Existing%20system%20or%20integration" className="sv-link">
                  Discuss an Existing System
                </Link>
                <Link to="/work" className="sv-link">
                  View Projects
                </Link>
              </div>
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
