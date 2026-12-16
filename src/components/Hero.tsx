import React from 'react';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Award, 
  Calendar, 
  Layers, 
  Cpu, 
  Database 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../config/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
  onOpenLinkedInModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal, onOpenLinkedInModal }) => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-grid"
    >
      {/* Background Pastel Radial Glow & Subtle Decorative Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[460px] bg-gradient-to-tr from-pastel-blush/55 via-pastel-lavender/45 to-pastel-peach/45 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute -bottom-10 left-10 w-80 h-80 bg-pastel-blue/50 rounded-full blur-[95px] pointer-events-none"></div>
      <div className="hidden lg:block absolute top-28 right-16 w-24 h-24 rounded-full border border-pastel-rose/50 bg-pastel-blush/15 pointer-events-none"></div>
      <div className="hidden lg:block absolute bottom-24 left-16 w-16 h-16 rounded-2xl rotate-12 border border-pastel-purple/40 bg-pastel-lavender/20 pointer-events-none"></div>

      <div className="relative max-w-5xl mx-auto w-full text-center space-y-8">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-pastel-rose/70 text-xs font-mono text-ink-800 shadow-glow-pink backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-3.5"></span>
          <span className="text-ink-900 font-medium">Open for Opportunities</span>
          <span className="text-pastel-rose">|</span>
          <span className="text-brand-pinkDeep font-semibold">Class of 2027</span>
        </div>

        {/* Main Name & Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
            <span className="text-ink-950 block sm:inline">PALAK </span>
            <span className="text-gradient-purple-blue">PATHAN</span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2 text-lg sm:text-2xl font-medium text-ink-700">
            <span className="text-ink-800 font-semibold">{personal.tagline}</span>
          </div>

          {/* Mission Quote */}
          <div className="max-w-2xl mx-auto pt-2">
            <p className="text-sm sm:text-base md:text-lg text-ink-700 italic leading-relaxed border-l-4 sm:border-l-0 sm:border-y border-pastel-rose/60 py-3 px-5 bg-gradient-to-r from-pastel-blush/20 via-white/80 to-pastel-lavender/25 rounded-2xl shadow-sm">
              &ldquo;{personal.quote}&rdquo;
            </p>
          </div>
        </div>

        {/* University & Academic Credentials Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-3xl mx-auto pt-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-pastel-blush text-xs text-ink-800 hover:border-brand-pink shadow-sm transition-all">
            <GraduationCap className="w-4 h-4 text-brand-pink flex-shrink-0" />
            <span className="font-semibold text-ink-950">{personal.education.college}</span>
            <span className="text-ink-500">•</span>
            <span className="text-ink-600">SPPU</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-pastel-lavender text-xs text-ink-800 hover:border-brand-purple shadow-sm transition-all">
            <Award className="w-4 h-4 text-brand-purple flex-shrink-0" />
            <span className="text-ink-600">CGPA:</span>
            <span className="font-bold text-brand-pinkDeep bg-pastel-blush/45 px-2 py-0.5 rounded-md border border-pastel-rose/50">
              {personal.education.cgpa}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-pastel-blue text-xs text-ink-800 hover:border-brand-blue shadow-sm transition-all">
            <Calendar className="w-4 h-4 text-brand-blue flex-shrink-0" />
            <span className="text-ink-600">Graduation:</span>
            <span className="font-semibold text-ink-950">2027</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 border border-pastel-peach text-xs text-ink-800 hover:border-brand-peachDeep/60 shadow-sm transition-all">
            <MapPin className="w-4 h-4 text-brand-peachDeep flex-shrink-0" />
            <span className="text-ink-800 font-medium">{personal.location}</span>
          </div>
        </div>

        {/* Target Hiring Roles (Spektra Systems, Tech companies) */}
        <div className="pt-2">
          <p className="text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-2.5 font-semibold">
            Actively Interviewing For
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
            {personal.rolesTargeted.map((role, rIdx) => {
              const pastelStyles = [
                'bg-pastel-blush/25 border-pastel-rose/60 hover:bg-pastel-blush/45',
                'bg-pastel-lavender/30 border-pastel-purple/50 hover:bg-pastel-lavender/50',
                'bg-pastel-peach/30 border-pastel-peach hover:bg-pastel-peach/55',
                'bg-pastel-blue/35 border-pastel-blue hover:bg-pastel-blue/60',
              ];
              return (
                <span
                  key={role}
                  className={`px-3 py-1 rounded-lg text-xs font-mono border text-ink-800 hover:text-ink-950 transition-all shadow-xs ${pastelStyles[rIdx % pastelStyles.length]}`}
                >
                  {role}
                </span>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
          {/* View My Projects */}
          <a
            href="#projects"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm active:scale-95"
          >
            <span>View My Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Download Resume */}
          <button
            onClick={onOpenResumeModal}
            className="btn-secondary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm active:scale-95"
          >
            <FileText className="w-4 h-4 text-brand-pink" />
            <span>Download Resume</span>
          </button>

          {/* Contact Me */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm text-ink-800 border border-pastel-lavender bg-pastel-lavender/25 hover:bg-pastel-lavender/45 hover:border-brand-purple hover:text-ink-950 transition-all active:scale-95 shadow-sm"
          >
            <Mail className="w-4 h-4 text-brand-purple" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Social Icons & External Profiles */}
        <div className="pt-4 flex items-center justify-center gap-4">
          {/* GitHub */}
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/90 border border-pastel-blush text-ink-800 hover:text-brand-pinkDeep hover:border-brand-pink hover:bg-pastel-blush/25 hover:shadow-glow-pink transition-all group shadow-sm"
            title="GitHub Profile - @palak2309"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </a>

          {/* LinkedIn Profile / Placeholder */}
          {personal.linkedinUrl ? (
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/90 border border-pastel-blue text-ink-800 hover:text-brand-blue hover:border-brand-blue hover:bg-pastel-blue/30 hover:shadow-glow-lavender transition-all group shadow-sm"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          ) : (
            <button
              onClick={onOpenLinkedInModal}
              className="p-3 rounded-xl bg-white/90 border border-pastel-blue text-ink-800 hover:text-brand-blue hover:border-brand-blue hover:bg-pastel-blue/30 transition-all group relative shadow-sm"
              title="LinkedIn Profile - Profile URL being finalized"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-brand-pink rounded-full border-2 border-pastel-cream"></span>
            </button>
          )}

          {/* Email Mailto */}
          <a
            href={`mailto:${personal.email}`}
            className="p-3 rounded-xl bg-white/90 border border-pastel-peach text-ink-800 hover:text-brand-peachDeep hover:border-brand-peachDeep/60 hover:bg-pastel-peach/30 transition-all group shadow-sm"
            title={`Direct Email - ${personal.email}`}
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </a>
        </div>

        {/* Bottom subtle tech highlight bar */}
        <div className="pt-8 border-t border-pastel-blush/60 flex flex-wrap items-center justify-center gap-6 text-xs text-ink-600 font-medium">
          <div className="flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-brand-pink" />
            <span>AI Application Engineering</span>
          </div>
          <span className="text-pastel-rose hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <Database className="w-4 h-4 text-brand-purple" />
            <span>Power BI & Star Schema</span>
          </div>
          <span className="text-pastel-rose hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-brand-blue" />
            <span>EVM Smart Contracts</span>
          </div>
        </div>

      </div>
    </section>
  );
};
