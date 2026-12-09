import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { TekmoraLogo } from '../ui/TekmoraLogo';
import './Navbar.css';

interface NavbarProps {
  onOpenContact?: () => void;
  onOpenSearch?: () => void;
}

const SERVICE_GROUPS = [
  {
    title: 'Product Engineering',
    items: [
      { label: 'Custom Software', to: '/services/custom-software-development' },
      { label: 'SaaS Development', to: '/services/saas-engineering-modernization' },
      { label: 'Mobile Apps', to: '/services/mobile-app-development' },
      { label: 'Web Applications', to: '/services/web-application-development' }
    ]
  },
  {
    title: 'Enterprise Solutions',
    items: [
      { label: 'ERP & Operations', to: '/services/erp-operations-software' },
      { label: 'Warehouse Software', to: '/services/warehouse-management-systems' },
      { label: 'Dashboards & Tools', to: '/services/internal-tools-dashboards' },
      { label: 'Integrations', to: '/services/performance-scaling-cloud-devops' }
    ]
  },
  {
    title: 'Digital Experiences',
    items: [
      { label: 'WordPress', to: '/services/wordpress-development' },
      { label: 'Shopify', to: '/services/shopify-development' },
      { label: 'UI/UX Design', to: '/services/ui-ux-product-design' }
    ]
  },
  {
    title: 'Specialist Engineering',
    items: [
      { label: 'AI & Automation', to: '/services/ai-integration-workflow-automation' },
      { label: 'Security & Auth', to: '/services/security-auth-multitenant' },
      { label: 'Production Hardening', to: '/services/production-hardening-code-rescue' }
    ]
  }
] as const;

const COMPANY_LINKS = [
  { label: 'About', to: '/about', note: 'Company background and approach' },
  { label: 'Workflow', to: '/workflow', note: 'How engagements are run' },
  { label: 'Agency Partnerships', to: '/agency-partners', note: 'White-label and subcontracting' },
  { label: 'Industries', to: '/industries', note: 'Sectors we support' }
] as const;

type MenuKey = 'services' | 'company' | null;

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001
  });

  useMotionValueEvent(scrollY, 'change', latest => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    setMobileAccordion(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openMenu) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };

    const handlePointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        servicesRef.current?.contains(target) ||
        companyRef.current?.contains(target)
      ) {
        return;
      }
      setOpenMenu(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointer);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointer);
    };
  }, [openMenu]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const servicesActive = location.pathname === '/services' || location.pathname.startsWith('/services/');
  const workActive = location.pathname === '/work' || location.pathname.startsWith('/work/');
  const companyActive =
    location.pathname === '/about' ||
    location.pathname === '/workflow' ||
    location.pathname === '/agency-partners' ||
    location.pathname === '/industries' ||
    location.pathname.startsWith('/industries/');
  const insightsActive = location.pathname === '/insights' || location.pathname.startsWith('/insights/');
  const contactActive = location.pathname === '/contact';

  return (
    <>
      <motion.header
        className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.55 }}
      >
        <motion.div
          className="header-scroll-progress"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          role="progressbar"
          aria-label="Page scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
        />

        <div className="container header-container">
          <Link to="/" className="brand-lockup" aria-label="Tekmora Home">
            <TekmoraLogo height={28} />
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <div
              ref={servicesRef}
              className={`nav-item${openMenu === 'services' ? ' is-open' : ''}${servicesActive ? ' is-active' : ''}`}
              onMouseEnter={() => setOpenMenu('services')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="nav-link"
                aria-expanded={openMenu === 'services'}
                aria-haspopup="true"
                onFocus={() => setOpenMenu('services')}
              >
                Services
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="nav-mega" role="menu">
                <div className="nav-mega-grid">
                  {SERVICE_GROUPS.map(group => (
                    <div key={group.title} className="nav-mega-col">
                      <p className="nav-mega-label">{group.title}</p>
                      {group.items.map(item => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`nav-mega-link${location.pathname === item.to ? ' is-active' : ''}`}
                          role="menuitem"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
                <Link to="/services" className="nav-mega-footer" role="menuitem">
                  View all services
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <Link to="/work" className={`nav-link${workActive ? ' is-active' : ''}`}>
              Work
            </Link>

            <div
              ref={companyRef}
              className={`nav-item${openMenu === 'company' ? ' is-open' : ''}${companyActive ? ' is-active' : ''}`}
              onMouseEnter={() => setOpenMenu('company')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="nav-link"
                aria-expanded={openMenu === 'company'}
                aria-haspopup="true"
                onFocus={() => setOpenMenu('company')}
              >
                Company
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="nav-panel" role="menu">
                {COMPANY_LINKS.map(item => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`nav-panel-link${location.pathname === item.to || (item.to !== '/about' && location.pathname.startsWith(`${item.to}/`)) ? ' is-active' : ''}`}
                    role="menuitem"
                  >
                    <strong>{item.label}</strong>
                    <span>{item.note}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/insights" className={`nav-link${insightsActive ? ' is-active' : ''}`}>
              Insights
            </Link>

            <Link to="/contact" className={`nav-link${contactActive ? ' is-active' : ''}`}>
              Contact
            </Link>
          </nav>

          <div className="header-actions">
            <Link
              to="/contact"
              className="header-cta"
              onClick={e => {
                if (onOpenContact) {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
            >
              Start a Project
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(open => !open)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <div className={`mobile-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-hidden={!mobileMenuOpen}>
        <div className="mobile-nav-backdrop" onClick={() => setMobileMenuOpen(false)} />
        <div className="mobile-nav-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-nav-header">
            <TekmoraLogo height={26} />
            <button type="button" className="mobile-close-btn" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>
              <X size={22} />
            </button>
          </div>

          <div className="mobile-nav-links">
            <div className={`mobile-group${mobileAccordion === 'services' ? ' is-open' : ''}`}>
              <button
                type="button"
                className="mobile-item mobile-accordion"
                aria-expanded={mobileAccordion === 'services'}
                onClick={() => setMobileAccordion(key => (key === 'services' ? null : 'services'))}
              >
                Services
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              {mobileAccordion === 'services' && (
                <div className="mobile-submenu">
                  <Link to="/services" onClick={() => setMobileMenuOpen(false)}>All services</Link>
                  {SERVICE_GROUPS.flatMap(group =>
                    group.items.map(item => (
                      <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}>
                        {item.label}
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            <Link to="/work" className="mobile-item" onClick={() => setMobileMenuOpen(false)}>
              Work
            </Link>

            <div className={`mobile-group${mobileAccordion === 'company' ? ' is-open' : ''}`}>
              <button
                type="button"
                className="mobile-item mobile-accordion"
                aria-expanded={mobileAccordion === 'company'}
                onClick={() => setMobileAccordion(key => (key === 'company' ? null : 'company'))}
              >
                Company
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              {mobileAccordion === 'company' && (
                <div className="mobile-submenu">
                  {COMPANY_LINKS.map(item => (
                    <Link key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/insights" className="mobile-item" onClick={() => setMobileMenuOpen(false)}>
              Insights
            </Link>

            <Link to="/contact" className="mobile-item" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>
          </div>

          <div className="mobile-nav-footer">
            <Link to="/contact" className="header-cta mobile-cta" onClick={() => setMobileMenuOpen(false)}>
              Start a Project
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
