import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, BookOpen, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolioData';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA.personal;

  const coreCurriculum = [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (Python & C)',
    'Database Management Systems (SQL & PL/SQL)',
    'Web Application Development',
    'Computer Networks & Protocols',
    'Operating Systems & Linux Architecture',
    'Software Engineering Methodologies',
    'Data Visualisation & Analytics Foundations',
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="glow-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Academic Foundation</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight">
          Formal <span className="text-gradient-purple-blue">Education</span>
        </h2>
        <p className="text-ink-700 text-sm sm:text-base leading-relaxed">
          Rigorous computer science curriculum emphasizing computer systems, algorithmic foundations, software design, and applied laboratory implementations.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="glow-card rounded-3xl p-6 sm:p-8 lg:p-9 border border-pastel-rose/70 bg-gradient-to-br from-white via-pastel-cream to-pastel-lavender/25 space-y-8 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pastel-rose via-pastel-purple to-pastel-blue"></div>
          
          {/* Main Institution Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-pastel-blush/60">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#D14B8F] to-[#8A67D2] flex items-center justify-center text-pastel-cream shadow-glow-pink flex-shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-brand-pinkDeep bg-pastel-blush/45 px-2.5 py-0.5 rounded-md border border-pastel-rose/60">
                  <span>{education.status}</span>
                </div>
                <h3 className="text-2xl font-bold text-ink-950">
                  {education.degree}
                </h3>
                <p className="text-sm font-semibold text-ink-800">
                  {education.college}
                </p>
                <p className="text-xs text-ink-600">
                  Affiliated with {education.university}
                </p>
              </div>
            </div>

            {/* Metrics: Timeline & CGPA */}
            <div className="flex sm:flex-row md:flex-col items-start md:items-end gap-2.5 font-mono text-xs flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-pastel-blue text-ink-800 shadow-xs">
                <Calendar className="w-3.5 h-3.5 text-brand-blue" />
                <span>{education.timeline}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pastel-blush/45 border border-pastel-rose text-brand-pinkDeep font-bold shadow-xs">
                <Award className="w-3.5 h-3.5 text-brand-pinkDeep" />
                <span>CGPA: {education.cgpa} / 10.0</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-ink-600 text-[11px]">
                <MapPin className="w-3 h-3 text-brand-peachDeep" />
                <span>{education.location}</span>
              </div>
            </div>
          </div>

          {/* Academic Highlights & Coursework */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-600 font-semibold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-pink" />
              <span>Core Academic Curriculum & Laboratory Coursework</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {coreCurriculum.map((course, idx) => {
                const chipTints = [
                  'border-pastel-blush hover:bg-pastel-blush/25 hover:border-brand-pink',
                  'border-pastel-lavender hover:bg-pastel-lavender/30 hover:border-brand-purple',
                  'border-pastel-peach hover:bg-pastel-peach/30 hover:border-brand-peachDeep/50',
                  'border-pastel-blue hover:bg-pastel-blue/35 hover:border-brand-blue',
                ];
                return (
                  <div
                    key={course}
                    className={`flex items-start gap-2 p-3 rounded-xl bg-white/90 border text-xs text-ink-800 transition-colors shadow-xs ${chipTints[idx % chipTints.length]}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink flex-shrink-0 mt-0.5" />
                    <span className="leading-snug font-medium">{course}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recruiter Note */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-pastel-blush/20 via-white to-pastel-lavender/20 border border-pastel-rose/50 text-xs text-ink-700 flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-brand-pink mt-1.5 flex-shrink-0"></span>
            <p className="leading-relaxed">
              Final-year computer science coursework concludes in 2027. Palak has maintained a <strong className="text-ink-950">7.98 CGPA</strong> while actively building practical repositories, smart contract test harnesses, and analytics dashboards outside classroom hours.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
