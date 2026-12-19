import {useEffect, useState} from 'react';
import {ArrowRight, Check, Monitor, Smartphone, Tablet, X} from 'lucide-react';
import type {ProjectItem} from '../types/portfolio';
import {SafeImage} from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  mode: 'details' | 'demo';
  onModeChange: (mode: 'details' | 'demo') => void;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

export function ProjectModal({
  project,
  mode,
  onModeChange,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const [viewport, setViewport] = useState<ViewportSize>('desktop');

  useEffect(() => {
    if (!project) return;
    setViewport('desktop');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const viewportWidthClass =
    viewport === 'mobile'
      ? 'max-w-[360px]'
      : viewport === 'tablet'
        ? 'max-w-[680px]'
        : 'max-w-full';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl dark:border-[#1F2937] dark:bg-[#0F141E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] px-5 py-4 sm:px-6 dark:border-[#1F2937]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              {project.sampleLabel} · {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display truncate text-lg font-bold text-[#0B0F19] sm:text-xl dark:text-[#F8FAFC]"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Mode Switcher */}
            <div className="flex items-center gap-1 rounded-lg bg-[#F3F4F6] p-1 dark:bg-[#151C29]">
              <button
                type="button"
                onClick={() => onModeChange('details')}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'details'
                    ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                    : 'text-[#4B5563] hover:text-[#0B0F19] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                Project Details
              </button>
              <button
                type="button"
                onClick={() => onModeChange('demo')}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'demo'
                    ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                    : 'text-[#4B5563] hover:text-[#0B0F19] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                Live Demo
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#4B5563] transition-colors hover:bg-[#F3F4F6] hover:text-[#0B0F19] dark:border-[#1F2937] dark:text-[#94A3B8] dark:hover:bg-[#151C29] dark:hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {mode === 'details' ? (
            <div className="space-y-6">
              {project.previewType === 'image' ? (
                <div className="overflow-hidden rounded-xl border border-[#E5E7EB] dark:border-[#1F2937]">
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 dark:border-[#1F2937] dark:bg-[#07090E]">
                  <div className="mx-auto max-w-2xl space-y-5">
                    <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 text-xs font-medium text-[#4B5563] dark:border-[#1F2937] dark:text-[#94A3B8]">
                      <span className="font-display text-sm font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                        Meridian Studio
                      </span>
                      <span>Capabilities · Work · Contact</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]">
                      {project.demoHeadline}
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {project.demoSections.slice(0, 3).map((item, i) => (
                        <div
                          key={item}
                          className="rounded-lg border border-[#E5E7EB] bg-white p-3.5 dark:border-[#1F2937] dark:bg-[#0F141E]"
                        >
                          <p className="font-mono text-[11px] text-[#6B7280] tabular-nums dark:text-[#64748B]">
                            0{i + 1}.
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFB] px-4 py-3 text-xs leading-relaxed text-[#4B5563] dark:border-[#1F2937] dark:bg-[#07090E] dark:text-[#94A3B8]">
                <span className="font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                  Sample Concept Notice:
                </span>{' '}
                This project is an illustrative sample layout showing design direction and structure. It is not presented as a live third-party client project.
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="space-y-4 md:col-span-7">
                  <h4 className="font-display text-base font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                    Concept Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4B5563] sm:text-[15px] dark:text-[#94A3B8]">
                    {project.fullDescription}
                  </p>

                  <div className="pt-2">
                    <h4 className="font-display text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                      Technologies Used
                    </h4>
                    <p className="mt-2 text-sm text-[#4B5563] dark:text-[#94A3B8]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 md:col-span-5">
                  <h4 className="font-display text-base font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                    Typical Deliverables
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Interactive Responsive Preview Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFB] px-4 py-2.5 dark:border-[#1F2937] dark:bg-[#07090E]">
                <p className="text-xs text-[#4B5563] dark:text-[#94A3B8]">
                  Interactive layout preview · Sample concept wireframe
                </p>
                <div className="flex items-center gap-1 rounded-lg bg-[#E5E7EB]/60 p-1 dark:bg-[#151C29]">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    aria-label="Desktop preview"
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      viewport === 'desktop'
                        ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                        : 'text-[#4B5563] dark:text-[#94A3B8]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('tablet')}
                    aria-label="Tablet preview"
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      viewport === 'tablet'
                        ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                        : 'text-[#4B5563] dark:text-[#94A3B8]'
                    }`}
                  >
                    <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
                    Tablet
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    aria-label="Mobile preview"
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      viewport === 'mobile'
                        ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                        : 'text-[#4B5563] dark:text-[#94A3B8]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    Mobile
                  </button>
                </div>
              </div>

              {/* Simulated Browser Viewport */}
              <div className="flex justify-center rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] p-4 dark:border-[#1F2937] dark:bg-[#07090E]">
                <div
                  className={`w-full overflow-hidden rounded-xl border border-[#D1D5DB] bg-white shadow-sm transition-all duration-200 dark:border-[#334155] dark:bg-[#0F141E] ${viewportWidthClass}`}
                >
                  {/* Simulated Browser Chrome */}
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#FAFAFB] px-4 py-2.5 dark:border-[#1F2937] dark:bg-[#151C29]">
                    <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                      preview.local/{project.id}
                    </span>
                    <span className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                      {viewport === 'desktop' ? '1280px' : viewport === 'tablet' ? '768px' : '360px'}
                    </span>
                  </div>

                  {/* Interactive Concept Preview Content */}
                  <div className="space-y-6 p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4 dark:border-[#1F2937]">
                      <span className="font-display text-sm font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                        {project.title.replace(' Concept', '')}
                      </span>
                      <span
                        className="rounded-md px-3 py-1.5 text-xs font-medium text-white"
                        style={{backgroundColor: project.demoAccent}}
                      >
                        {project.demoCta}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
                        {project.category} · {project.sampleLabel}
                      </p>
                      <h4 className="font-display text-2xl font-bold leading-tight text-[#0B0F19] sm:text-3xl dark:text-[#F8FAFC]">
                        {project.demoHeadline}
                      </h4>
                      <p className="max-w-xl text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                        {project.demoSubheadline}
                      </p>
                    </div>

                    {project.previewType === 'image' && (
                      <div className="overflow-hidden rounded-lg border border-[#E5E7EB] dark:border-[#1F2937]">
                        <SafeImage
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="aspect-[16/9] w-full object-cover"
                        />
                      </div>
                    )}

                    <div
                      className={`grid gap-3 ${
                        viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {project.demoSections.map((sec, i) => (
                        <div
                          key={sec}
                          className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFB] p-4 dark:border-[#1F2937] dark:bg-[#07090E]"
                        >
                          <p className="font-mono text-[11px] text-[#6B7280] tabular-nums dark:text-[#64748B]">
                            Section 0{i + 1}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                            {sec}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] bg-[#FAFAFB] px-5 py-4 sm:px-6 dark:border-[#1F2937] dark:bg-[#07090E]">
          <p className="text-xs text-[#4B5563] dark:text-[#94A3B8]">
            Need a website tailored like this sample concept?
          </p>
          <button
            type="button"
            onClick={() => onRequestSimilar(project)}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#3B82F6] dark:text-[#07090E] dark:hover:bg-[#60A5FA]"
          >
            Request Similar Website
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
