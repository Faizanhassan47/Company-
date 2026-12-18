import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../../components/seo/SEOHead';
import { buildServicesItemListSchema } from '../../data/aiSeo';
import { SERVICES_DATA } from '../../data/services';
import { FadeIn } from '../../components/motion/Motion';
import './ServicesPage.css';

type GroupId = 'product' | 'enterprise' | 'digital' | 'specialist';

const GROUP_META: Record<
  GroupId,
  { title: string; text: string; image?: string; imageAlt?: string; related?: { label: string; to: string }[] }
> = {
  product: {
    title: 'Product Engineering',
    text: 'Custom applications and product platforms built around how your users and teams work.',
    image: '/images/marketing/hero/software-workspace-editorial.jpg',
    imageAlt: 'Developer workstation used for application engineering',
    related: [
      { label: 'EMS', to: '/work/ems-employee-management' },
      { label: 'Service Manager', to: '/work/service-manager-system' }
    ]
  },
  enterprise: {
    title: 'Enterprise Solutions',
    text: 'Operations software for orders, inventory, warehouse workflows, reporting, and system connections.',
    image: '/images/marketing/services/warehouse-operations.jpg',
    imageAlt: 'Warehouse operations floor with inventory handling',
    related: [
      { label: 'Warehouse GRN', to: '/work/warehouse-grn-automation' },
      { label: 'SAP B1 Dashboard', to: '/work/sap-b1-production-dashboard' }
    ]
  },
  digital: {
    title: 'Digital Experiences',
    text: 'Websites, ecommerce stores, and product interfaces that stay editable and maintainable.',
    image: '/images/marketing/services/analytics-workstation.jpg',
    imageAlt: 'Workstation with analytics and product interface work',
    related: [
      { label: 'Shoestops', to: '/work/shoestops' },
      { label: 'Comments Fusion', to: '/work/comments-fusion' }
    ]
  },
  specialist: {
    title: 'Specialist Engineering',
    text: 'Focused disciplines for automation, security models, APIs, analytics, and production hardening.',
    related: [
      { label: 'Agency partnerships', to: '/agency-partners' },
      { label: 'Workflow', to: '/workflow' }
    ]
  }
};

const GROUP_SLUGS: Record<GroupId, string[]> = {
  product: [
    'custom-software-development',
    'saas-engineering-modernization',
    'mobile-app-development',
    'web-application-development',
    'enterprise-software-development'
  ],
  enterprise: [
    'erp-operations-software',
    'warehouse-management-systems',
    'internal-tools-dashboards',
    'performance-scaling-cloud-devops',
    'sap-business-one-integration',
    'erp-wms-development',
    'sap-b1-integration',
    'api-integration'
  ],
  digital: ['wordpress-development', 'shopify-development', 'ui-ux-product-design', 'web-development'],
  specialist: [
    'ai-integration-workflow-automation',
    'ai-agents-process-automation',
    'rag-enterprise-data-ai',
    'security-auth-multitenant',
    'production-hardening-code-rescue',
    'api-stripe-integrations',
    'maintenance-evolution-retainers',
    'ai-customer-support-chatbots',
    'data-bi-analytics'
  ]
};

const GROUP_ORDER: GroupId[] = ['product', 'enterprise', 'digital', 'specialist'];

export const ServicesPage: React.FC = () => {
  const grouped = useMemo(() => {
    const bySlug = new Map<string, (typeof SERVICES_DATA)[number]>();
    SERVICES_DATA.forEach(service => {
      if (!bySlug.has(service.slug)) bySlug.set(service.slug, service);
    });

    const assigned = new Set<string>();
    const groups = GROUP_ORDER.map(id => {
      const services = GROUP_SLUGS[id]
        .map(slug => bySlug.get(slug))
        .filter((service): service is (typeof SERVICES_DATA)[number] => Boolean(service));
      services.forEach(service => assigned.add(service.slug));
      return { id, ...GROUP_META[id], services };
    });

    const leftover = [...bySlug.values()].filter(service => !assigned.has(service.slug));
    if (leftover.length) {
      const specialist = groups.find(group => group.id === 'specialist');
      specialist?.services.push(...leftover);
    }

    return groups;
  }, []);

  return (
    <main className="services-page corp-services" id="main-content">
      <SEOHead
        title="Software Development Services Tekmora Solutions"
        description="Custom software, ERP, warehouse software, business dashboards, web apps, mobile apps, SaaS, WordPress, Shopify, and integrations from Tekmora Solutions."
        canonical="https://www.tekmorasolution.com/services"
        jsonLd={buildServicesItemListSchema()}
      />

      <FadeIn>
        <section className="svc-hero">
          <div className="container svc-hero-grid">
            <div>
              <p className="corp-kicker">Services</p>
              <h1>Software development for products, operations, and connected systems.</h1>
            </div>
            <p className="svc-hero-lede">
              Browse the full offering by capability area. Each page describes what Tekmora actually delivers for that kind of work.
            </p>
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={0.06}>
        <nav className="svc-jump container" aria-label="Service groups">
          {grouped.map(group => (
            <a key={group.id} href={`#${group.id}`}>
              {group.title}
            </a>
          ))}
        </nav>
      </FadeIn>

      {grouped.map((group, index) => (
        <FadeIn key={group.id} delay={0.04}>
        <section
          id={group.id}
          className={`svc-group section${index % 2 === 1 ? ' svc-group--tint' : ''}`}
        >
          <div className="container">
            <div className={`svc-group-head${group.image ? ' svc-group-head--media' : ''}`}>
              <div>
                <p className="corp-kicker">{String(index + 1).padStart(2, '0')}</p>
                <h2>{group.title}</h2>
                <p>{group.text}</p>
                {group.related && (
                  <div className="svc-related">
                    {group.related.map(item => (
                      <Link key={item.to} to={item.to}>
                        {item.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {group.image && (
                <figure className="svc-group-figure">
                  <img src={group.image} alt={group.imageAlt || ''} width={1400} height={933} loading="lazy" />
                </figure>
              )}
            </div>

            <ul className="svc-list">
              {group.services.map(service => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="svc-row">
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.shortDesc || service.tagline}</p>
                    </div>
                    <span className="svc-row-arrow" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </FadeIn>
      ))}

      <FadeIn>
        <section className="svc-cta section">
          <div className="container svc-cta-inner">
            <div>
              <p className="corp-kicker corp-kicker--on-dark">Next step</p>
              <h2>Not sure which service fits?</h2>
              <p>
                Describe the problem, the users, and the systems involved. We will help map that to a practical delivery path.
              </p>
            </div>
            <Link to="/contact?type=Not%20sure%20yet" className="corp-btn corp-btn--light">
              Discuss Your Project
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </FadeIn>
    </main>
  );
};

export default ServicesPage;
