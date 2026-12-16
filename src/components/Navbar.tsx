import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Send, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolioData';

interface NavbarProps {
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'certifications', 'education', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-pastel-cream/90 backdrop-blur-md border-b border-pastel-blush/70 shadow-sm shadow-pastel-rose/20 py-3'
          : 'bg-pastel-cream/40 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-pink/40 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D14B8F] via-[#B9A0E8] to-[#8A67D2] flex items-center justify-center font-mono font-bold text-pastel-cream text-base shadow-glow-pink group-hover:scale-105 transition-transform">
              PP
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-ink-900 tracking-wide text-sm sm:text-base group-hover:text-brand-pink transition-colors">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <span className="text-[11px] font-mono text-ink-600 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse"></span>
                Software Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-brand-pinkDeep font-semibold bg-gradient-to-r from-pastel-blush/55 to-pastel-lavender/55 border border-pastel-rose/50 shadow-sm'
                      : 'text-ink-700 hover:text-brand-pink hover:bg-pastel-blush/25'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-ink-800 border border-pastel-rose/80 bg-white/90 hover:bg-pastel-blush/25 hover:border-brand-pink hover:text-brand-pinkDeep transition-all shadow-sm"
              title="Download or view Palak Pathan's resume"
            >
              <FileText className="w-3.5 h-3.5 text-brand-pink" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenResumeModal}
              className="p-2 rounded-lg bg-white/90 border border-pastel-rose/70 text-ink-800 text-xs font-medium flex items-center gap-1 shadow-sm"
              aria-label="Resume"
            >
              <FileText className="w-3.5 h-3.5 text-brand-pink" />
              <span className="text-[11px]">CV</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/90 border border-pastel-rose/70 text-ink-800 hover:text-brand-pink focus:outline-none focus:ring-2 focus:ring-brand-pink/50 shadow-sm"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-brand-pink" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-pastel-rose/50 bg-pastel-cream/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 mt-2 shadow-xl shadow-pastel-rose/20 animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-pastel-blush/60">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-ink-800 hover:text-brand-pinkDeep hover:bg-pastel-blush/30 flex items-center gap-2"
              >
                <Sparkles className="w-3 h-3 text-brand-pink" />
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="btn-secondary w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
            >
              <FileText className="w-4 h-4 text-brand-pink" />
              Download Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
            >
              <Send className="w-4 h-4" />
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
