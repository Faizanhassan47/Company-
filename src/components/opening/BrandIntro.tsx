import React, { useCallback, useEffect, useRef, useState } from 'react';
import './BrandIntro.css';

interface BrandIntroProps {
  onComplete: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);
  const finished = useRef(false);
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setExiting(true);
    window.setTimeout(onComplete, 620);
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skipRef.current?.focus({ preventScroll: true });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(finish, reduced ? 900 : 2450);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [finish]);

  return (
    <div
      className={`brand-intro${exiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Tekmora software engineering introduction"
    >
      <div className="brand-intro__mini-logo" aria-hidden="true">
        <svg className="brand-intro__mark" viewBox="0 0 100 100" fill="none">
          <path
            className="brand-intro__stroke brand-intro__stroke--one"
            pathLength="1"
            d="M32 12 H46 V30 H62 V43 H46 V66 C46 72 43 76 36 78 C31 79.5 24 78 20 74 L25 63 C27 65 30 66 32 65 C33.5 64 34 62 34 58 V43 H10 V30 H32 V12 Z"
          />
          <path className="brand-intro__stroke brand-intro__stroke--two" pathLength="1" d="M52 46 L78 20 H96 L67 48 L52 46 Z" />
          <path className="brand-intro__stroke brand-intro__stroke--three" pathLength="1" d="M58 52 L96 86 H77 L48 60 L58 52 Z" />
          <circle className="brand-intro__dot" cx="49" cy="52" r="8.5" />
        </svg>
        <span className="brand-intro__mini-word">tekmora<span>.</span></span>
      </div>

      <div className="brand-intro__decode" aria-hidden="true">
        <div className="brand-intro__phrase brand-intro__phrase--one">
          <span className="brand-intro__noise">fK%9a_7X / pR0d</span>
          <span className="brand-intro__noise">EnT3rpr!se S0ft</span>
          <span className="brand-intro__resolved">Enterprise Software</span>
        </div>
        <div className="brand-intro__coordinates font-mono">
          <span>33</span><span>°</span><span>73</span>
        </div>
        <div className="brand-intro__phrase brand-intro__phrase--two">
          <span className="brand-intro__noise">B#1lt !n 1sl_mbd</span>
          <span className="brand-intro__noise">P4K / 33.6844 N</span>
          <span className="brand-intro__resolved">Built in Islamabad</span>
        </div>
      </div>

      <span className="brand-intro__reveal-edge" aria-hidden="true" />

      <button ref={skipRef} className="brand-intro__skip font-mono" type="button" aria-label="Skip Intro" onClick={finish}>
        Skip
      </button>
    </div>
  );
};

export default BrandIntro;
