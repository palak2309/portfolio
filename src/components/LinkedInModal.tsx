import React from 'react';
import { X, Mail, Info } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../config/portfolioData';

interface LinkedInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LinkedInModal: React.FC<LinkedInModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-pastel-cream border border-pastel-rose rounded-2xl shadow-2xl p-6 overflow-hidden text-ink-900"
        role="dialog"
        aria-modal="true"
        aria-labelledby="linkedin-modal-title"
      >
        <div className="flex items-start justify-between pb-3 border-b border-pastel-blush">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-pastel-blue/60 border border-pastel-blue flex items-center justify-center text-brand-blue">
              <LinkedinIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 id="linkedin-modal-title" className="text-base font-bold text-ink-950">
                LinkedIn Profile Notice
              </h3>
              <p className="text-xs text-ink-600">Palak Pathan</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-ink-600 hover:text-brand-pinkDeep hover:bg-pastel-blush/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-3.5 text-sm text-ink-800">
          <div className="flex gap-2.5 bg-pastel-blue/35 border border-pastel-blue rounded-xl p-3.5 text-xs text-ink-900">
            <Info className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
            <p>
              Palak is currently polishing her professional LinkedIn profile and will publish the verified URL shortly. In accordance with honest disclosure standards, no unverified link is displayed.
            </p>
          </div>

          <p className="text-xs text-ink-600">
            You can verify active repositories, commit histories, and code prototypes directly on GitHub, or reach out via email:
          </p>

          <div className="space-y-2 pt-1">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-pastel-blush/20 border border-pastel-blush text-ink-900 text-xs font-medium transition-all group"
            >
              <span className="flex items-center gap-2">
                <GithubIcon className="w-4 h-4 text-brand-pink" />
                View Repositories on GitHub
              </span>
              <span className="text-[11px] text-ink-600 group-hover:text-brand-pinkDeep">palak2309 &rarr;</span>
            </a>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=Connecting%20via%20Portfolio%20-%20Palak%20Pathan`}
              className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-pastel-blue/25 border border-pastel-blue text-ink-900 text-xs font-medium transition-all group"
            >
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-blue" />
                Connect via Direct Email
              </span>
              <span className="text-[11px] text-ink-600 group-hover:text-brand-blue">palakpathan23@gmail.com &rarr;</span>
            </a>
          </div>
        </div>

        <div className="pt-3 border-t border-pastel-blush flex justify-end">
          <button
            onClick={onClose}
            className="btn-secondary px-4 py-1.5 rounded-lg text-xs font-semibold"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
