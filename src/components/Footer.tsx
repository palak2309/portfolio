import React from 'react';
import { Mail, ArrowUp, Code2, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../config/portfolioData';

interface FooterProps {
  onOpenResumeModal: () => void;
  onOpenLinkedInModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResumeModal, onOpenLinkedInModal }) => {
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-pastel-blush bg-gradient-to-b from-pastel-cream to-pastel-blush/20 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-ink-700">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand & Bio (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#D14B8F] to-[#8A67D2] flex items-center justify-center font-mono font-bold text-pastel-cream text-sm shadow-glow-pink">
                PP
              </div>
              <div>
                <span className="font-bold text-ink-950 text-base block">{personal.name}</span>
                <span className="text-xs font-mono text-ink-600">{personal.tagline}</span>
              </div>
            </div>

            <p className="text-xs text-ink-700 leading-relaxed max-w-sm">
              Final-year B.Sc. Computer Science student at Christ College, Pune (SPPU). Focused on software engineering, AI application development, and practical data analytics.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-ink-600">
              <span className="w-2 h-2 rounded-full bg-brand-pink"></span>
              <span>Pune, Maharashtra, India</span>
            </div>
          </div>

          {/* Quick Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-950 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <a href="#about" className="hover:text-brand-pinkDeep transition-colors">About Background</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-brand-pinkDeep transition-colors">Technical Skills</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-brand-pinkDeep transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-brand-pinkDeep transition-colors">Design Patent & Achievements</a>
              </li>
              <li>
                <a href="#certifications" className="hover:text-brand-pinkDeep transition-colors">Verified Certifications</a>
              </li>
              <li>
                <a href="#education" className="hover:text-brand-pinkDeep transition-colors">Education & Degree</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-pinkDeep transition-colors">Contact Form</a>
              </li>
            </ul>
          </div>

          {/* Profiles & Actions (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-950 font-semibold">
              Connect & Credentials
            </h4>

            <div className="flex items-center gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white border border-pastel-blush text-ink-800 hover:text-brand-pinkDeep hover:border-brand-pink transition-all shadow-xs"
                title="GitHub Profile"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              {personal.linkedinUrl ? (
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white border border-pastel-blue text-ink-800 hover:text-brand-blue hover:border-brand-blue transition-all shadow-xs"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              ) : (
                <button
                  onClick={onOpenLinkedInModal}
                  className="p-2.5 rounded-xl bg-white border border-pastel-blue text-ink-800 hover:text-brand-blue hover:border-brand-blue transition-all shadow-xs"
                  title="LinkedIn Profile Notice"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </button>
              )}

              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-xl bg-white border border-pastel-peach text-ink-800 hover:text-brand-peachDeep hover:border-brand-peachDeep/60 transition-all shadow-xs"
                title="Send Email"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResumeModal}
                className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                Resume
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-ink-600 hover:text-brand-pinkDeep font-mono transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5 text-brand-pink" />
                <span>Back to top of page</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Verification Line */}
        <div className="pt-8 border-t border-pastel-blush/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Honest & Verified Developer Portfolio &bull; Class of 2027</span>
          </div>

          <div className="flex items-center gap-1.5 text-ink-600">
            <Code2 className="w-3.5 h-3.5 text-brand-purple" />
            <span>Engineered with React, TypeScript & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
