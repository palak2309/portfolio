import React, { useState } from 'react';
import { 
  Code, 
  Database, 
  Globe, 
  BarChart2, 
  Blocks, 
  Wrench, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolioData';

export const Skills: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const getCategoryTheme = (categoryName: string) => {
    switch (categoryName) {
      case 'Programming':
        return {
          icon: <Code className="w-5 h-5 text-brand-pinkDeep" />,
          iconBox: 'bg-pastel-blush/45 border-pastel-rose/70',
          topBar: 'from-pastel-rose to-pastel-blush',
          cardTint: 'to-pastel-blush/15 border-pastel-rose/60 hover:border-brand-pink',
        };
      case 'Databases':
        return {
          icon: <Database className="w-5 h-5 text-brand-blue" />,
          iconBox: 'bg-pastel-blue/55 border-pastel-blue',
          topBar: 'from-pastel-blue to-pastel-lavender',
          cardTint: 'to-pastel-blue/20 border-pastel-blue hover:border-brand-blue',
        };
      case 'Web Development':
        return {
          icon: <Globe className="w-5 h-5 text-brand-purple" />,
          iconBox: 'bg-pastel-lavender/55 border-pastel-purple/70',
          topBar: 'from-pastel-lavender to-pastel-purple',
          cardTint: 'to-pastel-lavender/20 border-pastel-purple/60 hover:border-brand-purple',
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
      case 'Tools & Cloud':
      default:
        return {
          icon: <Wrench className="w-5 h-5 text-brand-pinkDeep" />,
          iconBox: 'bg-pastel-blush/45 border-pastel-rose/70',
          topBar: 'from-pastel-rose to-pastel-peach',
          cardTint: 'to-pastel-blush/15 border-pastel-blush hover:border-brand-pink',
        };
    }
  };

  const categoriesList = ['All', ...skills.map(s => s.category)];

  const filteredSkills = selectedCategory === 'All' 
    ? skills 
    : skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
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
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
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

      {/* Grouped Skill Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((catGroup) => {
          const theme = getCategoryTheme(catGroup.category);
          return (
            <div
              key={catGroup.category}
              className={`glow-card rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-b from-white ${theme.cardTint} overflow-hidden transition-all duration-300`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.topBar}`}></div>
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 border-b border-pastel-blush/50 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${theme.iconBox}`}>
                      {theme.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink-950">{catGroup.category}</h3>
                      <span className="text-[11px] font-mono text-ink-600">
                        {catGroup.skills.length} core tools
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-ink-700 mb-4 leading-relaxed">
                  {catGroup.description}
                </p>

                {/* Skills Tags List */}
                <div className="flex flex-wrap gap-2">
                  {catGroup.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                        skill.highlight
                          ? 'bg-gradient-to-r from-pastel-blush/35 to-pastel-lavender/35 border border-pastel-rose/80 text-ink-950 font-medium shadow-xs hover:border-brand-pink'
                          : 'bg-pastel-cream border border-pastel-lavender/70 text-ink-800 hover:text-ink-950 hover:border-pastel-purple'
                      }`}
                    >
                      {skill.highlight ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-pink"></span>
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-pastel-purple"></span>
                      )}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="pt-5 mt-4 border-t border-pastel-blush/50 flex items-center justify-between text-[11px] text-ink-600 font-mono">
                <span className="flex items-center gap-1 text-ink-700">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Verified in Projects
                </span>
                <span>No synthetic metrics</span>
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
