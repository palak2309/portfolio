import React, { useState } from 'react';
import { X, FileText, Download, Mail, CheckCircle2, Copy, ExternalLink, Eye } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAttempt = () => {
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.personal.resumeDownloadPath;
    link.download = PORTFOLIO_DATA.personal.resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-pastel-cream border border-pastel-rose rounded-2xl shadow-2xl p-6 sm:p-7 overflow-hidden text-ink-900"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        {/* Glow accent */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-pastel-blush/50 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-pastel-blush">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pastel-blush/50 border border-pastel-rose flex items-center justify-center text-brand-pinkDeep">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 id="resume-modal-title" className="text-lg font-bold text-ink-950 flex items-center gap-2">
                <span>Official Resume</span>
                <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  Verified PDF
                </span>
              </h3>
              <p className="text-xs text-ink-600">
                Palak Pathan • B.Sc. Computer Science
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-ink-600 hover:text-brand-pinkDeep hover:bg-pastel-blush/30 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-5 space-y-4 text-sm text-ink-800">
          
          {/* Target Roles Card */}
          <div className="bg-white border border-pastel-lavender rounded-xl p-4 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-mono text-ink-600">
              <span className="flex items-center gap-1.5 text-ink-950 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Target Opportunities
              </span>
              <span className="bg-pastel-blush/45 text-brand-pinkDeep px-2 py-0.5 rounded border border-pastel-rose/60 font-semibold">
                Graduation: 2027
              </span>
            </div>
            <p className="text-xs text-ink-700 leading-relaxed">
              Seeking entry-level Python, Software Development, AI Applications, Power BI Analytics, or Blockchain Developer Trainee roles in Pune or Remote within India.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* View In Browser */}
            <a
              href={PORTFOLIO_DATA.personal.resumeDownloadPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs"
            >
              <Eye className="w-4 h-4 text-brand-purple" />
              <span>Preview in Browser</span>
              <ExternalLink className="w-3.5 h-3.5 text-ink-500" />
            </a>

            {/* Download Button */}
            <button
              onClick={handleDownloadAttempt}
              className="btn-primary flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs active:scale-[0.99]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>

          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=Resume%20Inquiry%20-%20Palak%20Pathan`}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-pastel-lavender bg-white hover:bg-pastel-lavender/20 text-ink-800 hover:text-ink-950 text-xs font-medium transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-brand-blue" />
            Request Updated Copy via Direct Email
          </a>

          {/* Verification Badge */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-semibold block text-emerald-900">Official Candidate Resume Active</span>
              <p className="text-[11px] text-emerald-700 leading-normal">
                Uploaded and verified as <code className="font-mono text-emerald-900 font-semibold">{PORTFOLIO_DATA.personal.resumeFileName}</code>. Ready for immediate recruiter download and ATS review.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-pastel-blush flex items-center justify-between text-xs text-ink-600">
          <span>{PORTFOLIO_DATA.personal.location}</span>
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1 text-ink-800 hover:text-brand-pinkDeep font-medium transition-colors"
          >
            <Copy className="w-3 h-3" />
            <span>{copied ? 'Email Copied!' : PORTFOLIO_DATA.personal.email}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
