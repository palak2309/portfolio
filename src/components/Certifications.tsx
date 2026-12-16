import React from 'react';
import { Award, ExternalLink, CheckCircle2, ShieldCheck, Calendar, Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolioData';

export const Certifications: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;

  const getIssuerBadge = (iconType: string) => {
    switch (iconType) {
      case 'redhat':
        return (
          <div className="w-12 h-12 rounded-xl bg-pastel-blush/60 border border-pastel-rose flex items-center justify-center font-bold text-brand-pinkDeep font-mono text-xs">
            RH
          </div>
        );
      case 'ibm':
        return (
          <div className="w-12 h-12 rounded-xl bg-pastel-blue/70 border border-pastel-blue flex items-center justify-center font-bold text-brand-blue font-mono text-xs">
            IBM
          </div>
        );
      case 'google':
      default:
        return (
          <div className="w-12 h-12 rounded-xl bg-pastel-peach/70 border border-pastel-peach flex items-center justify-center font-bold text-brand-peachDeep font-mono text-xs">
            GOOG
          </div>
        );
    }
  };

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="glow-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold">
          <Award className="w-3.5 h-3.5" />
          <span>Accredited Badges</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight">
          Verified <span className="text-gradient-purple-blue">Certifications</span>
        </h2>
        <p className="text-ink-700 text-sm sm:text-base leading-relaxed">
          Industry credentials in enterprise Python development, generative artificial intelligence, and instructional technology.
        </p>
      </div>

      {/* Certification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certifications.map((cert) => {
          const cardAccent =
            cert.iconType === 'redhat'
              ? 'to-pastel-blush/20 border-pastel-rose/70 hover:border-brand-pink top-bar-rose'
              : cert.iconType === 'ibm'
              ? 'to-pastel-blue/25 border-pastel-blue hover:border-brand-blue'
              : 'to-pastel-peach/25 border-pastel-peach hover:border-brand-peachDeep/60';
          const barGradient =
            cert.iconType === 'redhat'
              ? 'from-pastel-rose to-pastel-blush'
              : cert.iconType === 'ibm'
              ? 'from-pastel-blue to-pastel-lavender'
              : 'from-pastel-peach to-pastel-rose';
          return (
            <div
              key={cert.id}
              className={`glow-card rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-b from-white ${cardAccent} overflow-hidden transition-all duration-300`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${barGradient}`}></div>
              <div className="space-y-4">
                {/* Header: Issuer Logo & Status */}
                <div className="flex items-center justify-between pb-3 border-b border-pastel-blush/50">
                  {getIssuerBadge(cert.iconType)}
                  <div className="text-right">
                    <span className="text-xs font-bold text-ink-950 block">{cert.issuer}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verified Credential
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-ink-950 leading-snug">
                  {cert.title}
                </h3>

                {/* Metadata */}
                <div className="space-y-2 text-xs font-mono text-ink-700 bg-pastel-cream p-3.5 rounded-xl border border-pastel-lavender/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-brand-pink" />
                    <span>Issue Date: <strong className="text-ink-950">{cert.date}</strong></span>
                  </div>

                  {cert.creditHours && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-brand-purple" />
                      <span>Duration: <strong className="text-ink-950">{cert.creditHours}</strong></span>
                    </div>
                  )}

                  {cert.validity && (
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">{cert.validity}</span>
                    </div>
                  )}

                  {cert.badgeId && (
                    <div className="text-[10px] text-ink-600 pt-1.5 border-t border-pastel-blush/60 truncate">
                      Badge ID: {cert.badgeId}
                    </div>
                  )}
                </div>
              </div>

              {/* Verification Link Button */}
              <div className="pt-5 mt-4 border-t border-pastel-blush/50">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold group"
                  >
                    <span>Verify on Credly</span>
                    <ExternalLink className="w-3.5 h-3.5 text-brand-pink group-hover:translate-x-0.5 transition-transform" />
                  </a>
                ) : (
                  <div className="w-full text-center py-2 text-xs font-mono text-ink-700 bg-pastel-peach/25 rounded-xl border border-pastel-peach">
                    Authenticated by Google for Education
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
