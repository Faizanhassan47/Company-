import React from 'react';
import { PROJECTS } from '../../data/projects';
import './ProjectPosters.css';

type PosterSpec = {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  className?: string;
  optimized?: boolean;
  width?: number;
  height?: number;
};

const POSTERS: Record<string, PosterSpec> = {
  'ems-employee-management': {
    src: '/projects/ems.png',
    alt: 'EMS Employee Management System web dashboard and mobile self-service',
    kicker: 'Employee management',
    title: 'EMS',
    className: 'poster-wide'
  },
  'citi-books-platform': {
    src: '/projects/citi-store.png',
    alt: 'Citi Books storefront',
    kicker: 'Commerce',
    title: 'Citi Books',
    className: 'poster-wide'
  },
  'glucotrack-cgm': {
    src: '/projects/glucotrack-phones.png',
    alt: 'Circle CGM patient app with live glucose reading, sensor connection and wellness dashboard',
    kicker: 'Healthcare· IoT',
    title: 'Circle CGM',
    className: 'poster-app'
  },
  'service-manager-system': {
    src: '/projects/service-manager.png',
    alt: 'Service Manager System mobile app for field visits, tickets and QR scan',
    kicker: 'Field service· Mobile',
    title: 'Service Manager',
    className: 'poster-wide'
  },
  'quran-ayat-app': {
    src: '/projects/ayat.png',
    alt: 'Ayat Steem Quran companion with library, audio player and qibla',
    kicker: 'Mobile',
    title: 'Ayat',
    className: 'poster-wide'
  },
  'fitness-mobile-app': {
    src: '/projects/fitness.png',
    alt: 'Fitness app with workouts, weekly progress and activity',
    kicker: 'Mobile',
    title: 'Fitness',
    className: 'poster-wide'
  },
  'warehouse-grn-automation': {
    src: '/projects/warehouse.png',
    alt: 'WMS warehouse management system with inventory, GRN and SAP Business One operations',
    kicker: 'Warehouse· SAP B1',
    title: 'WMS',
    className: 'poster-wide'
  },
  shoestops: {
    src: '/projects/shoestops.png',
    alt: 'Shoestops footwear ecommerce storefront',
    kicker: 'Commerce',
    title: 'Shoestops',
    className: 'poster-wide'
  },
  'comments-fusion': {
    src: '/projects/comments-fusion.png',
    alt: 'Comments Fusion campaign automation dashboard',
    kicker: 'Automation',
    title: 'Comments Fusion',
    className: 'poster-wide'
  },
  'transcend-healthcare': {
    src: '/projects/transcend-healthcare.png',
    alt: 'Transcend Healthcare multilingual medical website',
    kicker: 'Healthcare',
    title: 'Transcend',
    className: 'poster-wide'
  },
  'sap-b1-production-dashboard': {
    src: '/projects/pms.png',
    alt: 'PMS production management system with orders, planning and machine efficiency',
    kicker: 'Manufacturing· SAP B1',
    title: 'PMS',
    className: 'poster-wide'
  },
  'leoedge-dashboard': {
    src: '/projects/leoedge.png',
    alt: 'LeoEdge HR attendance and payroll portal',
    kicker: 'Enterprise',
    title: 'LeoEdge',
    className: 'poster-wide'
  },
  'hyperblock-studio': {
    src: '/projects/hyperblock.png',
    alt: 'HyperBlock Studio creative web platform',
    kicker: 'Studio',
    title: 'HyperBlock',
    className: 'poster-wide'
  },
  grabzer: {
    src: '/projects/grabzer.png',
    alt: 'Grabzer multilingual consumer platform',
    kicker: 'Consumer',
    title: 'Grabzer',
    className: 'poster-wide'
  },
  'grabzer-admin': {
    src: '/projects/grabzer-admin.png',
    alt: 'Grabzer admin operations console',
    kicker: 'Admin',
    title: 'Grabzer Admin',
    className: 'poster-wide'
  },
  'seven-koncepts': {
    src: '/projects/seven-koncepts.png',
    alt: 'Seven Koncepts corporate profile website',
    kicker: 'Corporate',
    title: 'Seven Koncepts',
    className: 'poster-wide'
  },
  'bombay-fifty': {
    src: '/projects/bombay-fifty.png',
    alt: 'Bombay Fifty restaurant menu website',
    kicker: 'Hospitality',
    title: 'Bombay Fifty',
    className: 'poster-wide'
  },
  'lb908-dashboard': {
    src: '/projects/lb908.png',
    alt: 'LB908 business network dashboard',
    kicker: 'Network',
    title: 'LB908',
    className: 'poster-wide'
  },
  'islamabad-prime-builders': {
    src: '/projects/islamabad-prime-builders.png',
    alt: 'Islamabad Prime Builders public website and property sales installment management system',
    kicker: 'Real estate ERP',
    title: 'Prime Builders',
    className: 'poster-wide'
  }
};

const ShotPoster: React.FC<PosterSpec & { priority?: boolean }> = ({ src, alt, kicker, title, className = '', optimized, width, height, priority }) => (
  <figure className={`project-poster ${className}`}>
    <picture>
      {optimized && <source srcSet={src.replace(/\.jpg$/, '.avif')} type="image/avif" />}
      {optimized && <source srcSet={src.replace(/\.jpg$/, '.webp')} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
    <figcaption>
      <span>{kicker}</span>
      <strong>{title}</strong>
    </figcaption>
  </figure>
);

const TypePoster: React.FC<{ title: string; category: string; stack: string[] }> = ({ title, category, stack }) => (
  <figure className="project-poster poster-type">
    <figcaption>
      <span>Software</span>
      <strong>{title}</strong>
    </figcaption>
    <p>{category}</p>
    {stack.length > 0 && <div className="poster-stack">{stack.join(' ·  ')}</div>}
  </figure>
);

export const ProjectPoster: React.FC<{ slug: string; priority?: boolean }> = ({ slug, priority = false }) => {
  const poster = POSTERS[slug];
  if (poster) return <ShotPoster {...poster} priority={priority} />;

  const project = PROJECTS.find(item => item.slug === slug);
  return (
    <TypePoster
      title={project?.title ?? 'Product'}
      category={project?.category ?? 'Custom software'}
      stack={(project?.technologies ?? []).slice(0, 3)}
    />
  );
};
