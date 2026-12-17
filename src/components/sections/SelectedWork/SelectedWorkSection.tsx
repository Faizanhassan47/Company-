import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fadeInUp } from '../../../utils/animations';
import './SelectedWorkSection.css';

interface ProjectFeature {
  id: string;
  number: string;
  category: string;
  title: string;
  challenge: string;
  whatWeBuilt: string;
  technologies: string[];
  outcomes: { label: string; val: string }[];
  slug: string;
  imageSrc: string;
  imageAlt: string;
  visualPosition: 'right' | 'left';
}

const FEATURED_PROJECTS: ProjectFeature[] = [
  {
    id: 'ems-employee-management',
    number: '01',
    category: 'Enterprise Management· SAP Business One',
    title: 'EMS Employee Management System',
    challenge: 'HR and managers needed one place for workforce overview, attendance, leave approvals, and department reporting with mobile self-service for employees.',
    whatWeBuilt: 'A React web admin console and React Native mobile self-service app for employees, attendance, leave workflows, departments, and reports.',
    technologies: ['React', 'React Native', 'Node.js', 'Express', 'SQL Server'],
    outcomes: [
      { label: 'Platforms', val: 'Web + Mobile' },
      { label: 'Focus', val: 'Attendance· Leave' },
      { label: 'Users', val: 'HR· Employees' }
    ],
    slug: 'ems-employee-management',
    imageSrc: '/projects/ems.png',
    imageAlt: 'EMS Employee Management System dashboard and mobile self-service',
    visualPosition: 'right'
  },
  {
    id: 'service-manager-system',
    number: '02',
    category: 'Field Service· Mobile',
    title: 'Service Manager System',
    challenge: 'Field technicians needed a mobile home for todayâ€™s visits, service tickets, equipment QR scan, and completing on-site work.',
    whatWeBuilt: 'A React Native/Expo app for field plans, service tickets with timelines, equipment QR scanning, and complete-visit actions.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Vision Camera'],
    outcomes: [
      { label: 'Platforms', val: 'Android· iOS' },
      { label: 'Focus', val: 'Visits· Tickets' },
      { label: 'Field ops', val: 'QR· Complete visit' }
    ],
    slug: 'service-manager-system',
    imageSrc: '/projects/service-manager.png',
    imageAlt: 'Service Manager System mobile field service application',
    visualPosition: 'left'
  },
  {
    id: 'shoestops',
    number: '03',
    category: 'E-Commerce Platform',
    title: 'Shoestops High-Performance Storefront',
    challenge: 'A legacy monolithic codebase suffered from slow initial load times (>4s) and high friction on mobile checkout flows.',
    whatWeBuilt: 'A modern, edge-rendered commercial storefront with instantaneous catalog search, multi-variant filtering, and streamlined checkout.',
    technologies: ['Next.js', 'React', 'Node.js', '', 'Tailwind'],
    outcomes: [
      { label: 'PageSpeed Score', val: '98 / 100' },
      { label: 'Conversion Lift', val: '+42%' },
      { label: 'Catalog Search', val: '< 50ms' }
    ],
    slug: 'shoestops',
    imageSrc: '/images/projects/shoestops-ecommerce.jpg',
    imageAlt: 'Shoestops high-performance e-commerce storefront',
    visualPosition: 'right'
  }
];

export const SelectedWorkSection: React.FC = () => {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        {/* Section Meta Header */}
        <div className="work-header-block">
          <div className="section-label-chip font-mono">
            <span className="chip-dot" />
            <span>SELECTED WORK</span>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
          >
            <h2 className="work-title">
              Software we've designed for <span className="text-orange">real businesses.</span>
            </h2>
            <p className="work-lead-text">
              A selection of web applications, mobile platforms, and operational systems built to solve complicated business bottlenecks and power critical workflows.
            </p>
          </motion.div>
        </div>

        {/* Project Case Cards - Alternating Layouts with Large Real Screenshots */}
        <div className="work-projects-list">
          {FEATURED_PROJECTS.map((project) => (
            <motion.article 
              key={project.id}
              className={`project-case-card ${project.visualPosition === 'left' ? 'layout-visual-left' : 'layout-visual-right'}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInUp}
            >
              {/* Text / Information Side */}
              <div className="project-case-content">
                <div>
                  <div className="project-header-pill font-mono">
                    <span className="project-index text-orange">{project.number}</span>
                    <span className="project-cat-name">{project.category}</span>
                  </div>

                  <h3 className="project-headline">
                    <Link to={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>

                  {/* Challenge & What We Built Sections */}
                  <div className="project-narrative-block">
                    <div className="narrative-item">
                      <span className="narrative-label font-mono">THE CHALLENGE</span>
                      <p className="narrative-text">{project.challenge}</p>
                    </div>

                    <div className="narrative-item">
                      <span className="narrative-label font-mono">WHAT WE BUILT</span>
                      <p className="narrative-text">{project.whatWeBuilt}</p>
                    </div>
                  </div>

                  {/* Outcome Metrics Strip */}
                  <div className="project-outcomes">
                    {project.outcomes.map((out) => (
                      <div key={out.label} className="outcome-item">
                        <span className="outcome-val font-mono">{out.val}</span>
                        <span className="outcome-lbl font-mono">{out.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="project-tech-strip font-mono">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-badge-item">{tech}</span>
                    ))}
                  </div>
                </div>

                {/* Case Study Link CTA */}
                <div className="project-case-actions">
                  <Link to={`/work/${project.slug}`} className="btn-case-study">
                    <span>View Case Study</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Large Real Product Screenshot Visual */}
              <div className="project-case-visual">
                <Link to={`/work/${project.slug}`} className="visual-image-wrapper" aria-label={`View ${project.title} Case Study`}>
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    className="project-screenshot-img"
                    loading="lazy"
                  />
                  <div className="image-overlay-reveal">
                    <span className="overlay-pill font-mono">
                      <span>Explore Full Case Study</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Callout to Full Archive */}
        <div className="work-footer-cta">
          <span>Looking for more industry-specific implementations?</span>
          <Link to="/work" className="btn-all-work font-mono">
            <span>Explore All Work & Case Studies</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};
