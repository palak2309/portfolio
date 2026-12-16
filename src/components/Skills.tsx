import React, { useState } from 'react';
import {
  Code,
  Database,
  Globe,
  BarChart2,
  Blocks,
  Wrench,
  Sparkles,
  CheckCircle2,
  Server,
  BrainCircuit,
  ExternalLink,
  X,
  ArrowUpRight,
  Award,
  FolderGit2,
  MousePointerClick,
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../config/portfolioData';
import { GithubIcon } from './SocialIcons';

interface ActiveSkillSelection {
  category: string;
  skill: SkillItem;
}

const TechLogoIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V6h3.9v.7H6.6S4 6.4 4 10.6s2.3 4 2.3 4h1.4v-2s-.1-2.3 2.2-2.3h3.9s2.2.1 2.2-2.1V4.2S16.3 2 11.9 2Zm-2 1.4a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#4A89B8"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8V18H12v-.7h5.4s2.6.3 2.6-3.9-2.3-4-2.3-4h-1.4v2s.1 2.3-2.2 2.3h-3.9S8 13.6 8 15.8v4S7.7 22 12.1 22Zm2-1.4a.7.7 0 1 1 0-1.4.7.7 0 0 1 0-1.4Z"
            fill="#D14B8F"
          />
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 17.5c3.5.9 7.8.4 8.5-.9.3-.5-.3-.9-.9-1.1m-7.4 4c3.9.8 8.2.5 9.1-.8m-8-4.7c2.8.6 6.2.4 6.8-.7"
            stroke="#C96A42"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11.5 3.5c1.5 1.8-1.7 3.1-.5 5 .7 1.1 2.3 1.5 1.8 3.2m2-7.2c1.1 1.4-1.2 2.4-.3 3.9"
            stroke="#D14B8F"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#4A89B8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#4A89B8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#8A67D2"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#D14B8F"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#4A89B8" />
          <path
            d="M7.5 11.2h4.2M9.6 11.2v6.3m4.1-4.8c0-1 .9-1.6 2.1-1.6 1 0 1.7.4 2.1 1m-4.2 3.8c.4.8 1.2 1.2 2.2 1.2 1.2 0 2.1-.6 2.1-1.6 0-1.9-4.1-1-4.1-3"
            stroke="#FFF9FC"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
            stroke="#5D9C76"
            strokeWidth="1.7"
            fill="#5D9C76"
            fillOpacity="0.14"
          />
          <path
            d="M9.5 15V9.5l5 5.5V9.5"
            stroke="#3B7A57"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" stroke="#4A89B8" strokeWidth="1.6" fill="#C9E4F5" fillOpacity="0.5" />
          <path d="M5.5 6.5v10.5c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8V6.5" stroke="#4A89B8" strokeWidth="1.6" />
          <path d="M5.5 11.8c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8" stroke="#8A67D2" strokeWidth="1.4" />
        </svg>
      );
    case 'Power BI':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="13" width="3.5" height="7" rx="1" fill="#EFA3C8" />
          <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="#C96A42" />
          <rect x="16" y="4.5" width="3.5" height="15.5" rx="1" fill="#D14B8F" />
        </svg>
      );
    case 'Solidity':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5 17 11H7l5-8.5Z" fill="#B9A0E8" fillOpacity="0.65" stroke="#8A67D2" strokeWidth="1.3" />
          <path d="M12 21.5 7 13h10l-5 8.5Z" fill="#DCD0FF" stroke="#8A67D2" strokeWidth="1.3" />
        </svg>
      );
    case 'Vercel AI SDK':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4.5 20.5 19H3.5L12 4.5Z" fill="#211B33" />
          <circle cx="12" cy="14" r="2" fill="#EFA3C8" />
        </svg>
      );
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.2 3.2 6.2 13h6v7.8l7-9.8h-6V3.2Z"
            fill="#5D9C76"
            fillOpacity="0.3"
            stroke="#3B7A57"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Cloudflare Workers':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 5 14 12l-5.5 7M13.5 5 19 12l-5.5 7"
            stroke="#C96A42"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M5 12h4.5" stroke="#D14B8F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Git':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="12"
            y="3"
            width="12.7"
            height="12.7"
            rx="2.5"
            transform="rotate(45 12 3)"
            fill="#F8C8DC"
            fillOpacity="0.65"
            stroke="#D14B8F"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="9.5" r="1.4" fill="#D14B8F" />
          <circle cx="12" cy="15" r="1.4" fill="#8A67D2" />
          <circle cx="15" cy="12" r="1.4" fill="#D14B8F" />
          <path d="M12 10.9v2.7m0-2.7 2 1" stroke="#211B33" strokeWidth="1.3" />
        </svg>
      );
  }
};

export const Skills: React.FC = () => {
  const { skills, projects } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSkill, setActiveSkill] = useState<ActiveSkillSelection | null>(null);

  const featuredLogos: { name: string; category: string; tint: string }[] = [
    { name: 'Python', category: 'Programming Languages', tint: 'border-pastel-rose/70 hover:bg-pastel-blush/25' },
    { name: 'Java', category: 'Programming Languages', tint: 'border-pastel-peach hover:bg-pastel-peach/25' },
    { name: 'React', category: 'Web Development', tint: 'border-pastel-blue hover:bg-pastel-blue/25' },
    { name: 'TypeScript', category: 'Web Development', tint: 'border-pastel-blue hover:bg-pastel-blue/25' },
    { name: 'Node.js', category: 'Backend & API Development', tint: 'border-pastel-lavender hover:bg-pastel-lavender/25' },
    { name: 'PostgreSQL', category: 'Databases', tint: 'border-pastel-blue hover:bg-pastel-blue/25' },
    { name: 'Vercel AI SDK', category: 'AI & Data Technologies', tint: 'border-pastel-rose/70 hover:bg-pastel-blush/25' },
    { name: 'Power BI', category: 'Data Analytics', tint: 'border-pastel-peach hover:bg-pastel-peach/25' },
    { name: 'Solidity', category: 'Blockchain', tint: 'border-pastel-purple/70 hover:bg-pastel-lavender/25' },
    { name: 'Supabase', category: 'Developer Tools & Cloud', tint: 'border-pastel-lavender hover:bg-pastel-lavender/25' },
    { name: 'Cloudflare Workers', category: 'Backend & API Development', tint: 'border-pastel-peach hover:bg-pastel-peach/25' },
    { name: 'Git', category: 'Developer Tools & Cloud', tint: 'border-pastel-rose/70 hover:bg-pastel-blush/25' },
  ];

  const findSkillInPortfolio = (skillName: string, categoryName?: string): ActiveSkillSelection | null => {
    for (const cat of skills) {
      if (categoryName && cat.category !== categoryName) continue;
      const found = cat.skills.find((s) => s.name === skillName);
      if (found) return { category: cat.category, skill: found };
    }
    return null;
  };

  const handleSelectSkill = (category: string, skill: SkillItem) => {
    if (activeSkill?.skill.name === skill.name && activeSkill?.category === category) {
      setActiveSkill(null);
      return;
    }
    setActiveSkill({ category, skill });
  };

  const getCategoryTheme = (categoryName: string) => {
    switch (categoryName) {
      case 'Programming Languages':
        return {
          icon: <Code className="w-5 h-5 text-brand-pinkDeep" />,
          iconBox: 'bg-pastel-blush/45 border-pastel-rose/70',
          topBar: 'from-pastel-rose to-pastel-blush',
          cardTint: 'to-pastel-blush/15 border-pastel-rose/60 hover:border-brand-pink',
        };
      case 'Web Development':
        return {
          icon: <Globe className="w-5 h-5 text-brand-purple" />,
          iconBox: 'bg-pastel-lavender/55 border-pastel-purple/70',
          topBar: 'from-pastel-lavender to-pastel-purple',
          cardTint: 'to-pastel-lavender/20 border-pastel-purple/60 hover:border-brand-purple',
        };
      case 'Backend & API Development':
        return {
          icon: <Server className="w-5 h-5 text-brand-blue" />,
          iconBox: 'bg-pastel-blue/55 border-pastel-blue',
          topBar: 'from-pastel-blue to-pastel-rose',
          cardTint: 'to-pastel-blue/20 border-pastel-blue hover:border-brand-blue',
        };
      case 'Databases':
        return {
          icon: <Database className="w-5 h-5 text-brand-blue" />,
          iconBox: 'bg-pastel-blue/55 border-pastel-blue',
          topBar: 'from-pastel-blue to-pastel-lavender',
          cardTint: 'to-pastel-blue/20 border-pastel-blue hover:border-brand-blue',
        };
      case 'AI & Data Technologies':
        return {
          icon: <BrainCircuit className="w-5 h-5 text-brand-pinkDeep" />,
          iconBox: 'bg-pastel-blush/50 border-pastel-rose',
          topBar: 'from-[#EFA3C8] via-pastel-lavender to-pastel-peach',
          cardTint: 'to-pastel-blush/20 border-pastel-rose/70 hover:border-brand-pink',
        };
      case 'Data Analytics':
        return {
          icon: <BarChart2 className="w-5 h-5 text-brand-peachDeep" />,
          iconBox: 'bg-pastel-peach/60 border-pastel-peach',
          topBar: 'from-pastel-peach to-pastel-rose',
          cardTint: 'to-pastel-peach/20 border-pastel-peach hover:border-brand-peachDeep/60',
        };
      case 'Blockchain':
        return {
          icon: <Blocks className="w-5 h-5 text-brand-purple" />,
          iconBox: 'bg-pastel-lavender/60 border-pastel-purple/70',
          topBar: 'from-pastel-purple to-pastel-blue',
          cardTint: 'to-pastel-lavender/20 border-pastel-lavender hover:border-brand-purple',
        };
      case 'Developer Tools & Cloud':
      default:
        return {
          icon: <Wrench className="w-5 h-5 text-brand-peachDeep" />,
          iconBox: 'bg-pastel-peach/55 border-pastel-peach',
          topBar: 'from-pastel-peach to-pastel-lavender',
          cardTint: 'to-pastel-peach/15 border-pastel-peach hover:border-brand-pink',
        };
    }
  };

  const categoriesList = ['All', ...skills.map((s) => s.category)];

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const matchedProjects = activeSkill?.skill.projects
    ? projects.filter((p) =>
        activeSkill.skill.projects!.includes(
          p.id as 'auto-audit' | 'token-estate' | 'smart-metro-analytics'
        )
      )
    : [];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <div className="glow-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Core Competencies</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight">
          Technical <span className="text-gradient-purple-blue">Skills & Tooling</span>
        </h2>
        <p className="text-ink-700 text-sm sm:text-base leading-relaxed">
          Cleanly structured stack developed through academic coursework, independent engineering, and practical individual prototypes.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'btn-primary shadow-glow-pink'
                  : 'bg-white/90 border border-pastel-blush text-ink-700 hover:text-brand-pinkDeep hover:border-pastel-rose hover:bg-pastel-blush/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Compact Core Stack Technology Logo Grid */}
      <div className="glow-card rounded-2xl p-4 sm:p-5 mb-8 bg-gradient-to-r from-white via-pastel-cream to-pastel-lavender/20 border border-pastel-blush/80">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink-800">
            <span className="w-2 h-2 rounded-full bg-brand-pink"></span>
            <span>Core Stack Quick-Select</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-600">
            <MousePointerClick className="w-3.5 h-3.5 text-brand-pink" />
            <span>Click any logo or skill badge to trace project usage</span>
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2.5">
          {featuredLogos.map((item) => {
            const isSelected = activeSkill?.skill.name === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  const found = findSkillInPortfolio(item.name, item.category);
                  if (found) handleSelectSkill(found.category, found.skill);
                }}
                aria-pressed={isSelected}
                className={`group flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-center transition-all duration-200 ${
                  isSelected
                    ? 'bg-gradient-to-br from-pastel-blush/55 to-pastel-lavender/55 border-brand-pink shadow-glow-pink -translate-y-0.5'
                    : `bg-white/90 ${item.tint} shadow-xs hover:-translate-y-0.5`
                }`}
                title={`Inspect where ${item.name} was used`}
              >
                <div className="w-8 h-8 rounded-lg bg-pastel-cream border border-pastel-blush/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TechLogoIcon name={item.name} className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-semibold text-ink-900 leading-tight truncate max-w-full">
                  {item.name === 'Cloudflare Workers'
                    ? 'CF Workers'
                    : item.name === 'Vercel AI SDK'
                    ? 'AI SDK'
                    : item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Skill Provenance & Project Usage Drawer */}
      {activeSkill && (
        <div
          id="skill-provenance-panel"
          className="glow-card rounded-3xl p-5 sm:p-6 mb-8 border border-brand-pink/60 bg-gradient-to-br from-white via-pastel-cream to-pastel-blush/20 shadow-glow-combo animate-in fade-in duration-200 relative overflow-hidden"
          role="region"
          aria-live="polite"
          aria-label={`Project usage for ${activeSkill.skill.name}`}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D14B8F] via-pastel-purple to-pastel-blue"></div>

          <div className="flex items-start justify-between gap-4 pb-4 border-b border-pastel-blush/70">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-brand-pinkDeep bg-pastel-blush/50 px-2.5 py-0.5 rounded-full border border-pastel-rose/70">
                  {activeSkill.category}
                </span>
                <span className="text-xs font-mono text-ink-600">
                  {matchedProjects.length > 0
                    ? `Applied in ${matchedProjects.length} ${matchedProjects.length === 1 ? 'Project' : 'Projects'}`
                    : activeSkill.skill.certificationTitle
                    ? 'Verified Certification'
                    : 'Coursework & Practical Practice'}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-ink-950 flex items-center gap-2">
                <span>{activeSkill.skill.name}</span>
                <span className="text-xs font-mono font-normal text-ink-600">
                  — Practical Usage & Evidence
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                {activeSkill.skill.context}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="p-2 rounded-xl bg-white border border-pastel-blush text-ink-600 hover:text-brand-pinkDeep hover:border-brand-pink transition-colors shrink-0"
              aria-label="Close skill usage panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-4">
            {matchedProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl p-4 bg-white/95 border border-pastel-lavender hover:border-brand-pink transition-all flex flex-col justify-between gap-3 shadow-xs"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-pastel-blush/45 text-brand-pinkDeep border border-pastel-rose/60">
                          <FolderGit2 className="w-3 h-3" />
                          {project.type}
                        </span>
                        <a
                          href="#projects"
                          className="text-[11px] font-mono font-semibold text-brand-purple hover:text-brand-pinkDeep inline-flex items-center gap-0.5"
                        >
                          <span>Carousel</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>

                      <h4 className="text-sm font-bold text-ink-950 leading-snug">
                        {project.title}
                      </h4>

                      <p className="text-xs text-ink-700 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-pastel-blush/50">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold btn-primary"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold btn-secondary"
                      >
                        <GithubIcon className="w-3 h-3 text-brand-pink" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/90 border border-pastel-lavender text-xs text-ink-800">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-brand-purple shrink-0" />
                  <span>
                    {activeSkill.skill.certificationTitle
                      ? `Verified credential: ${activeSkill.skill.certificationTitle}`
                      : 'Core academic & self-practised skill verified in coursework and technical training.'}
                  </span>
                </div>
                {activeSkill.skill.certificationTitle && (
                  <a
                    href="#certifications"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-brand-pinkDeep hover:underline"
                  >
                    <span>View Certification</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Grouped Skill Cards Grid */}
      <div
        className={`grid gap-5 ${
          filteredSkills.length === 1
            ? 'grid-cols-1 max-w-lg mx-auto'
            : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
        }`}
      >
        {filteredSkills.map((catGroup) => {
          const theme = getCategoryTheme(catGroup.category);
          return (
            <div
              key={catGroup.category}
              className={`glow-card rounded-2xl p-5 flex flex-col justify-between bg-gradient-to-b from-white ${theme.cardTint} overflow-hidden transition-all duration-300`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.topBar}`}></div>
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-3.5 border-b border-pastel-blush/50 mb-3.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`p-2 rounded-xl border shrink-0 ${theme.iconBox}`}>
                      {theme.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-ink-950 leading-snug">
                        {catGroup.category}
                      </h3>
                      <span className="text-[11px] font-mono text-ink-600">
                        {catGroup.skills.length} {catGroup.skills.length === 1 ? 'skill' : 'skills'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-ink-700 mb-3.5 leading-relaxed">
                  {catGroup.description}
                </p>

                {/* Interactive Clickable Skills Tags List */}
                <div className="flex flex-wrap gap-1.5">
                  {catGroup.skills.map((skill) => {
                    const isSelected =
                      activeSkill?.skill.name === skill.name &&
                      activeSkill?.category === catGroup.category;
                    const projectCount = skill.projects?.length || 0;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => handleSelectSkill(catGroup.category, skill)}
                        aria-pressed={isSelected}
                        title={`Click to inspect ${skill.name} usage`}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#D14B8F] to-[#8A67D2] text-pastel-cream border border-transparent shadow-glow-pink font-semibold'
                            : skill.highlight
                            ? 'bg-gradient-to-r from-pastel-blush/35 to-pastel-lavender/35 border border-pastel-rose/80 text-ink-950 font-medium shadow-xs hover:border-brand-pink hover:-translate-y-0.5'
                            : 'bg-pastel-cream border border-pastel-lavender/70 text-ink-800 hover:text-ink-950 hover:border-brand-pink/60 hover:bg-pastel-blush/20 hover:-translate-y-0.5'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isSelected
                              ? 'bg-pastel-cream'
                              : skill.highlight
                              ? 'bg-brand-pink'
                              : 'bg-pastel-purple'
                          }`}
                        ></span>
                        <span>{skill.name}</span>
                        {projectCount > 0 && (
                          <span
                            className={`text-[9px] px-1 py-0.2 rounded font-semibold ${
                              isSelected
                                ? 'bg-white/25 text-pastel-cream'
                                : 'bg-white/90 text-brand-pinkDeep border border-pastel-rose/60'
                            }`}
                          >
                            {projectCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="pt-4 mt-4 border-t border-pastel-blush/50 flex items-center justify-between gap-2 text-[11px] text-ink-600 font-mono">
                <span className="flex items-center gap-1 text-ink-700 whitespace-nowrap">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  Verified
                </span>
                <span className="whitespace-nowrap">Click tag for projects</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recruiter Evaluation Note */}
      <div className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-pastel-cream via-white to-pastel-lavender/25 border border-pastel-blush text-center max-w-2xl mx-auto shadow-sm">
        <p className="text-xs text-ink-700">
          <strong className="text-ink-950">Honest Evaluation Policy:</strong> This portfolio does not employ arbitrary proficiency percentages or misleading skill bars. Every listed technology is anchored by code repositories, projects, or certified curriculum completion.
        </p>
      </div>
    </section>
  );
};
