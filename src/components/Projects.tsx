import React, { useState, useEffect } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Maximize2,
  AlertTriangle,
  Info,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PORTFOLIO_DATA } from '../config/portfolioData';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [modalImage, setModalImage] = useState<{ url: string; title: string; caption: string } | null>(null);

  const total = projects.length;

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // Keyboard navigation (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalImage) return; // Ignore when modal is open
      if (e.key === 'ArrowRight') nextProject();
      if (e.key === 'ArrowLeft') prevProject();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalImage]);

  // Subtle auto-rotate timer (pauses on hover)
  useEffect(() => {
    if (!isAutoPlaying || modalImage !== null) return;
    const timer = setInterval(() => {
      nextProject();
    }, 7000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, modalImage]);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="glow-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Interactive 3D Carousel</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight">
          Featured <span className="text-gradient-purple-blue">Projects & Systems</span>
        </h2>
        <p className="text-ink-700 text-sm sm:text-base leading-relaxed">
          Explore genuine project interfaces and working prototypes. Click on any card or screenshot to inspect high-resolution views.
        </p>

        {/* Carousel Indicator & Control Bar */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            onClick={prevProject}
            aria-label="Previous project"
            className="p-2.5 rounded-xl bg-white/90 border border-pastel-rose/70 text-ink-700 hover:text-brand-pinkDeep hover:border-brand-pink hover:bg-pastel-blush/20 transition-all active:scale-95 shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setActiveIndex(idx)}
                className={`transition-all duration-300 rounded-full flex items-center justify-center ${
                  activeIndex === idx
                    ? 'w-8 h-2.5 bg-gradient-to-r from-[#D14B8F] to-[#8A67D2] shadow-glow-pink'
                    : 'w-2.5 h-2.5 bg-pastel-rose/60 hover:bg-brand-pink'
                }`}
                aria-label={`Go to slide ${idx + 1}: ${p.title}`}
              />
            ))}
          </div>

          <button
            onClick={nextProject}
            aria-label="Next project"
            className="p-2.5 rounded-xl bg-white/90 border border-pastel-rose/70 text-ink-700 hover:text-brand-pinkDeep hover:border-brand-pink hover:bg-pastel-blush/20 transition-all active:scale-95 shadow-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="p-2.5 rounded-xl bg-white/90 border border-pastel-lavender text-ink-600 hover:text-brand-purple hover:border-brand-purple transition-colors ml-2 shadow-sm"
            title={isAutoPlaying ? 'Pause rotation' : 'Resume rotation'}
          >
            {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* 3D Circular Carousel Stage */}
      <div 
        className="relative min-h-[1080px] sm:min-h-[1040px] md:min-h-[1060px] flex items-start justify-center pt-2 pb-8"
        style={{ perspective: '1400px' }}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className="relative w-full max-w-3xl flex items-start justify-center">
          {projects.map((project, idx) => {
            // Compute circular offset relative to activeIndex
            const offset = (idx - activeIndex + total) % total;
            
            // 3D positioning parameters
            let transform = '';
            let zIndex = 10;
            let opacity = 0.4;
            let pointerEvents: 'auto' | 'none' = 'none';

            if (offset === 0) {
              // Active Center Card
              transform = 'translateX(0%) translateZ(0px) rotateY(0deg) scale(1)';
              zIndex = 30;
              opacity = 1;
              pointerEvents = 'auto';
            } else if (offset === 1) {
              // Right Card (next)
              transform = 'translateX(45%) translateZ(-160px) rotateY(-18deg) scale(0.85)';
              zIndex = 20;
              opacity = 0.65;
              pointerEvents = 'auto';
            } else if (offset === total - 1) {
              // Left Card (prev)
              transform = 'translateX(-45%) translateZ(-160px) rotateY(18deg) scale(0.85)';
              zIndex = 20;
              opacity = 0.65;
              pointerEvents = 'auto';
            } else {
              // Hidden / background card
              transform = 'translateX(0%) translateZ(-300px) scale(0.7)';
              zIndex = 5;
              opacity = 0;
            }

            const isCenter = offset === 0;

            const cardPastelTheme =
              project.badgeColor === 'purple'
                ? {
                    surface: 'bg-gradient-to-b from-white via-pastel-cream to-pastel-blush/30',
                    border: isCenter ? 'border-pastel-rose shadow-glow-combo' : 'border-pastel-blush',
                    topBar: 'from-[#D14B8F] via-pastel-rose to-pastel-lavender',
                    badge: 'bg-pastel-blush/55 text-brand-pinkDeep border-pastel-rose/80',
                    featureBox: 'bg-white/85 border-pastel-blush/80',
                  }
                : project.badgeColor === 'blue'
                ? {
                    surface: 'bg-gradient-to-b from-white via-pastel-cream to-pastel-lavender/35',
                    border: isCenter ? 'border-pastel-purple shadow-glow-combo' : 'border-pastel-lavender',
                    topBar: 'from-brand-purple via-pastel-purple to-pastel-blue',
                    badge: 'bg-pastel-lavender/65 text-brand-purple border-pastel-purple/80',
                    featureBox: 'bg-white/85 border-pastel-lavender/90',
                  }
                : {
                    surface: 'bg-gradient-to-b from-white via-pastel-cream to-pastel-peach/35',
                    border: isCenter ? 'border-pastel-peach shadow-glow-combo' : 'border-pastel-peach/70',
                    topBar: 'from-[#D97757] via-pastel-peach to-pastel-rose',
                    badge: 'bg-pastel-peach/65 text-brand-peachDeep border-brand-peachDeep/30',
                    featureBox: 'bg-white/85 border-pastel-peach/80',
                  };

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                className={`absolute top-0 w-full transition-all duration-700 ease-out ${
                  !isCenter ? 'cursor-pointer hover:opacity-90' : ''
                }`}
                style={{
                  transform,
                  zIndex,
                  opacity,
                  pointerEvents,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className={`glow-card rounded-3xl overflow-hidden border transition-all duration-300 backdrop-blur-xl ${cardPastelTheme.surface} ${cardPastelTheme.border}`}>
                  {/* Decorative pastel top bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${cardPastelTheme.topBar}`}></div>
                  
                  {/* Card Header Media: Prominent Actual Project Screenshot */}
                  <div className="relative group/screenshot w-full aspect-[16/10] bg-ink-950/90 overflow-hidden border-b border-pastel-blush/60">
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.title} actual working screenshot`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/screenshot:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient Overlay & High-Res Inspection Trigger */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent flex flex-col justify-between p-4 opacity-95 group-hover/screenshot:opacity-100 transition-opacity">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-white/95 text-ink-950 border border-pastel-rose/70 backdrop-blur-md shadow-sm">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Genuine Screenshot</span>
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setModalImage({
                              url: project.screenshotUrl,
                              title: project.title,
                              caption: project.screenshotCaption,
                            });
                          }}
                          className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md active:scale-95"
                          title="Click to view full-resolution screenshot"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Enlarge</span>
                        </button>
                      </div>

                      {/* Bottom Caption Pill */}
                      <div className="bg-ink-950/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-[11px] font-mono text-pastel-cream truncate">
                        {project.screenshotCaption}
                      </div>
                    </div>
                  </div>

                  {/* Card Body: Details, Stack & Actions */}
                  <div className="p-6 sm:p-7 space-y-4">
                    
                    {/* Badges Bar */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-white text-ink-900 border border-pastel-rose/60 shadow-xs">
                        PROJECT 0{idx + 1}
                      </span>

                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${cardPastelTheme.badge}`}>
                        {project.type}
                      </span>

                      {project.teamDisclaimer && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-ink-700 bg-white/80 px-2.5 py-0.5 rounded-md border border-pastel-lavender">
                          <Users className="w-3 h-3 text-brand-pink" />
                          Team Scope
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-ink-950 tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs text-brand-pinkDeep font-mono mt-0.5 font-medium">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Legal Notice for TokenEstate */}
                    {project.legalDisclaimer && (
                      <div className="p-3 rounded-xl bg-pastel-peach/45 border border-brand-peachDeep/30 text-ink-900 text-xs flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-brand-peachDeep shrink-0 mt-0.5" />
                        <span className="leading-snug font-medium">{project.legalDisclaimer}</span>
                      </div>
                    )}

                    {/* Team Disclaimer Notice */}
                    {project.teamDisclaimer && (
                      <div className="p-2.5 rounded-xl bg-white/80 border border-pastel-lavender/80 text-[11px] text-ink-700 flex items-start gap-2">
                        <Info className="w-3.5 h-3.5 text-brand-purple shrink-0 mt-0.5" />
                        <span className="leading-normal">{project.teamDisclaimer}</span>
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-ink-800 text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Capabilities List */}
                    <div className="space-y-1.5 pt-1">
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-ink-600 font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-brand-pink" />
                        <span>Core Technical Capabilities</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {project.features.slice(0, 4).map((feature, fIdx) => (
                          <div
                            key={fIdx}
                            className={`flex items-start gap-1.5 p-2 rounded-xl border text-xs text-ink-800 ${cardPastelTheme.featureBox}`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink shrink-0 mt-0.5" />
                            <span className="leading-tight text-[11px]">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Badges */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/90 border border-pastel-lavender text-ink-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links Bar */}
                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-pastel-blush/60">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold active:scale-95"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold active:scale-95"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-brand-pink" />
                        <span>GitHub Code</span>
                      </a>

                      {/* Additional Technical Deliverable Button */}
                      {project.additionalScreenshots && project.additionalScreenshots.length > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const extra = project.additionalScreenshots![0];
                            setModalImage({
                              url: extra.url,
                              title: `${project.title} — ${extra.title}`,
                              caption: `Verified Technical Deliverable: ${extra.title}`,
                            });
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-ink-800 hover:text-brand-purple border border-pastel-blue bg-pastel-blue/35 hover:bg-pastel-blue/60 transition-colors ml-auto shadow-xs"
                          title="View architecture deliverable"
                        >
                          <Layers className="w-3.5 h-3.5 text-brand-blue" />
                          <span>{project.additionalScreenshots[0].title}</span>
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen High-Resolution Image Preview Modal */}
      {modalImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/75 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setModalImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="relative max-w-5xl w-full bg-pastel-cream border border-pastel-rose rounded-2xl p-4 sm:p-6 overflow-hidden max-h-[92vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-pastel-blush">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-pinkDeep font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Project Deliverable Screenshot</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-ink-950">
                  {modalImage.title}
                </h4>
                <p className="text-xs text-ink-600 font-mono">
                  {modalImage.caption}
                </p>
              </div>
              <button
                onClick={() => setModalImage(null)}
                className="p-1.5 rounded-lg text-ink-600 hover:text-brand-pinkDeep hover:bg-pastel-blush/30 transition-colors"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Image Body */}
            <div className="py-4 overflow-auto flex-1 flex items-center justify-center bg-white rounded-xl my-2 border border-pastel-lavender">
              <img
                src={modalImage.url}
                alt={modalImage.title}
                className="max-w-full max-h-[68vh] object-contain rounded-lg shadow-md"
              />
            </div>

            {/* Modal Footer */}
            <div className="pt-2 border-t border-pastel-blush text-xs text-ink-600 flex flex-wrap justify-between items-center font-mono gap-2">
              <span className="text-ink-800 font-medium">Palak Pathan • Developer Portfolio</span>
              <a
                href={modalImage.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-pinkDeep hover:text-brand-purple font-semibold inline-flex items-center gap-1"
              >
                <span>Open original image asset</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
