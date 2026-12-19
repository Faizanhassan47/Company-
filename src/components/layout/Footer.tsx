import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_CONTACT } from '../../data/company';
import { TekmoraLogo } from '../ui/TekmoraLogo';
import { FadeIn } from '../motion/Motion';
import './Footer.css';

const SERVICES = [
  { label: 'Custom Software', to: '/services/custom-software-development' },
  { label: 'ERP & Operations', to: '/services/erp-operations-software' },
  { label: 'Warehouse Software', to: '/services/warehouse-management-systems' },
  { label: 'Web Development', to: '/services/web-application-development' },
  { label: 'Mobile Apps', to: '/services/mobile-app-development' },
  { label: 'SaaS Development', to: '/services/saas-engineering-modernization' },
  { label: 'All services', to: '/services' }
] as const;

const COMPANY = [
  { label: 'About', to: '/about' },
  { label: 'Workflow', to: '/workflow' },
  { label: 'Agency Partnerships', to: '/agency-partners' },
  { label: 'Industries', to: '/industries' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' }
] as const;

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <FadeIn>
          <div className="footer-cta-band">
            <div>
              <p className="footer-kicker">Next step</p>
              <h2>Tell us what you need the software to do.</h2>
              <p>
                Share the problem, the users, and the systems involved. We will review the requirements and discuss practical next steps.
              </p>
            </div>
            <Link to="/contact" className="footer-cta">
              Discuss Your Project
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="footer-grid">
            <div className="footer-brand">
              <TekmoraLogo height={28} theme="dark" />
              <p>
                Tekmora Solutions builds business systems, digital products, and connected applications designed around how organisations operate.
              </p>
              <a href={`mailto:${COMPANY_CONTACT.email}`} className="footer-mail">
                {COMPANY_CONTACT.email}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              {COMPANY_CONTACT.phone ? (
                <a href={`tel:${COMPANY_CONTACT.phoneTel}`} className="footer-mail">
                  {COMPANY_CONTACT.phone}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : null}
              {COMPANY_CONTACT.location ? (
                <p className="footer-location">{COMPANY_CONTACT.location}</p>
              ) : null}
              <a
                href={COMPANY_CONTACT.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-mail"
              >
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <nav className="footer-col" aria-label="Footer services">
              <p className="footer-col-title">Services</p>
              {SERVICES.map(item => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <nav className="footer-col" aria-label="Footer company">
              <p className="footer-col-title">Company</p>
              {COMPANY.map(item => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <nav className="footer-col" aria-label="Footer work">
              <p className="footer-col-title">Work</p>
              <Link to="/work">Projects</Link>
              {/* Hidden from showcase: Warehouse GRN, EMS, Service Manager */}
              <Link to="/work/islamabad-prime-builders">Islamabad Prime Builders</Link>
              <Link to="/work/citi-books-platform">Citi Books</Link>
              <Link to="/work/glucotrack-cgm">Circle CGM</Link>
            </nav>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="footer-bottom">
            <p>© {year} Tekmora Solutions</p>
            <div className="footer-legal">
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
};
