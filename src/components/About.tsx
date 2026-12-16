import React from 'react';
import { 
  User, 
  Code2, 
  BrainCircuit, 
  BarChart3, 
  Blocks, 
  GraduationCap, 
  CheckCircle,
  ShieldCheck
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolioData';

export const About: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="glow-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold">
          <User className="w-3.5 h-3.5" />
          <span>Professional Background</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight">
          About <span className="text-gradient-purple-blue">Palak Pathan</span>
        </h2>
        <p className="text-ink-700 text-sm sm:text-base leading-relaxed">
          Final-year Computer Science student passionate about transforming theoretical computer science into production-ready software, intelligent data pipelines, and distributed applications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Narrative - 7 cols */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glow-card rounded-2xl p-6 sm:p-8 space-y-5 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pastel-rose via-pastel-purple to-pastel-blue"></div>
            <h3 className="text-xl font-bold text-ink-950 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-pink"></span>
              Engineering Mindset & Background
            </h3>

            {personal.about.map((paragraph, index) => (
              <p key={index} className="text-ink-800 text-sm sm:text-base leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Core Values / Working Philosophy */}
            <div className="pt-4 border-t border-pastel-blush/60 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-pastel-blush/20 border border-pastel-blush">
                <CheckCircle className="w-4 h-4 text-brand-pink flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-ink-950">Grounded & Transparent</h4>
                  <p className="text-[12px] text-ink-700">Clear attribution of team contributions and prototype boundaries.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-pastel-lavender/25 border border-pastel-lavender">
                <Code2 className="w-4 h-4 text-brand-purple flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-ink-950">Pragmatic Tech Stack</h4>
                  <p className="text-[12px] text-ink-700">Hands-on with modern React, TypeScript, Python, and SQL.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Academic Profile Summary Card */}
          <div className="glow-card rounded-2xl p-6 bg-gradient-to-r from-pastel-cream via-pastel-blush/20 to-pastel-lavender/25 border border-pastel-rose/60">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#D14B8F] to-[#8A67D2] flex items-center justify-center text-pastel-cream shadow-glow-pink">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950">{personal.education.degree}</h4>
                  <p className="text-xs font-medium text-ink-800">{personal.education.college}</p>
                  <p className="text-[11px] text-ink-600">{personal.education.university}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-pastel-rose/40 pt-3 sm:pt-0 sm:pl-5">
                <div>
                  <span className="text-[11px] font-mono text-ink-600 uppercase block">Current CGPA</span>
                  <span className="text-xl font-extrabold text-brand-pinkDeep font-mono">{personal.education.cgpa}</span>
                </div>
                <div className="border-l border-pastel-rose/40 pl-4">
                  <span className="text-[11px] font-mono text-ink-600 uppercase block">Graduation</span>
                  <span className="text-xl font-bold text-brand-purple font-mono">2027</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hands-on Experience Domains - 5 cols */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-ink-600 mb-1 flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-4 h-4 text-brand-pink" />
            <span>Hands-on Project Domains</span>
          </div>

          {/* Domain 1: AI Auditing */}
          <div className="glow-card rounded-2xl p-5 bg-gradient-to-br from-white to-pastel-blush/20 border border-pastel-rose/70 hover:border-brand-pink transition-all">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-pastel-blush/50 border border-pastel-rose flex items-center justify-center text-brand-pinkDeep flex-shrink-0">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-ink-950">AI-Assisted Financial Auditing</h4>
                  <span className="text-[10px] font-mono bg-pastel-blush/55 text-brand-pinkDeep px-2 py-0.5 rounded border border-pastel-rose/60 font-semibold shrink-0">
                    AutoAudit
                  </span>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">
                  Collaborated on detecting vendor overpayments, duplicate invoice submissions, and overdue liabilities with automated summaries powered by the Vercel AI SDK and Supabase PostgreSQL.
                </p>
              </div>
            </div>
          </div>

          {/* Domain 2: Blockchain Tokenisation */}
          <div className="glow-card rounded-2xl p-5 bg-gradient-to-br from-white to-pastel-lavender/25 border border-pastel-purple/60 hover:border-brand-purple transition-all">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-pastel-lavender/60 border border-pastel-purple flex items-center justify-center text-brand-purple flex-shrink-0">
                <Blocks className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-ink-950">Blockchain Tokenisation Prototypes</h4>
                  <span className="text-[10px] font-mono bg-pastel-lavender/60 text-brand-purple px-2 py-0.5 rounded border border-pastel-purple/60 font-semibold shrink-0">
                    TokenEstate
                  </span>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">
                  Built smart contract prototypes using Solidity (ERC-1155) and Hardhat testing suites to explore fractional unit representation, SHA-256 document fingerprinting, and Cloudflare Worker APIs.
                </p>
              </div>
            </div>
          </div>

          {/* Domain 3: Power BI Data Analytics */}
          <div className="glow-card rounded-2xl p-5 bg-gradient-to-br from-white to-pastel-peach/25 border border-pastel-peach hover:border-brand-peachDeep/60 transition-all">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-pastel-peach/65 border border-pastel-peach flex items-center justify-center text-brand-peachDeep flex-shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-ink-950">Power BI Data Analytics</h4>
                  <span className="text-[10px] font-mono bg-pastel-peach/60 text-brand-peachDeep px-2 py-0.5 rounded border border-brand-peachDeep/30 font-semibold shrink-0">
                    Smart Metro
                  </span>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">
                  Engineered dimensional Star Schema models (<code className="font-mono text-[11px] bg-pastel-peach/30 px-1 rounded">Fact_Metro_Operations</code> + 5 Dimensions) consolidating 54,882+ transit passenger records across 18 stations into actionable peak-hour heatmaps and revenue yields.
                </p>
              </div>
            </div>
          </div>

          {/* Domain 4: Design Patent (Registered Design) */}
          <div className="glow-card rounded-2xl p-5 bg-gradient-to-br from-white to-pastel-blue/30 border border-pastel-blue hover:border-brand-blue transition-all">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-pastel-blue/65 border border-pastel-blue flex items-center justify-center text-brand-blue flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-ink-950">Design Patent (Registered Design)</h4>
                  <span className="text-[10px] font-mono bg-pastel-blue/60 text-brand-blue px-2 py-0.5 rounded border border-brand-blue/30 font-semibold shrink-0">
                    Reg. 476212-001
                  </span>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">
                  Named co-applicant on an official design patent for a Non-Invasive Blood Glucose Monitoring Patch registered with the Controller General of Patents, Designs and Trade Marks (Class 24-01).
                </p>
                <div className="pt-1">
                  <a href="#achievements" className="text-[11px] font-mono font-semibold text-brand-pinkDeep hover:text-brand-purple hover:underline inline-flex items-center gap-1">
                    <span>View Patent Documents & Gazette</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
