import {useMemo, useState} from 'react';
import {ArrowUpRight, Eye, Layers} from 'lucide-react';
import {PROJECT_CATEGORIES, PROJECTS, SKILLS} from '../data/portfolioData';
import type {ProjectCategory, ProjectItem, SkillItem} from '../types/portfolio';
import {ProjectModal} from './ProjectModal';
import {SafeImage} from './SafeImage';

interface SkillsPortfolioSectionProps {
  onRequestSimilar: (project: ProjectItem) => void;
}

const SKILL_GROUPS: Array<'All' | SkillItem['category']> = [
  'All',
  'Core Web',
  'Frameworks & CMS',
  'Quality & Craft',
];

function AgencyMockupPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#E2E8F0] p-5 dark:from-[#0F172A] dark:via-[#111827] dark:to-[#172554]">
      <div className="flex items-center justify-between border-b border-[#CBD5E1]/70 pb-3 dark:border-[#334155]">
        <span className="font-display text-xs font-bold tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]">
          Meridian Studio
        </span>
        <span className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
          Capabilities · Work · Brief
        </span>
      </div>

      <div className="my-auto py-4">
        <p className="text-[11px] font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          Digital Agency Concept
        </p>
        <p className="font-display mt-1 text-lg font-bold leading-snug text-[#0B0F19] dark:text-[#F8FAFC]">
          Design &amp; web engineering for modern brands.
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {['01. Strategy', '02. Design', '03. Build'].map((step) => (
            <div
              key={step}
              className="rounded-lg border border-[#CBD5E1]/80 bg-white/85 px-2.5 py-2 text-[10px] font-medium text-[#1E293B] dark:border-[#334155] dark:bg-[#0F141E]/85 dark:text-[#E2E8F0]"
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#CBD5E1]/70 pt-2.5 text-[10px] text-[#475569] dark:border-[#334155] dark:text-[#94A3B8]">
        <span>Interactive layout concept</span>
        <span className="font-medium text-[#1D4ED8] dark:text-[#60A5FA]">Start brief →</span>
      </div>
    </div>
  );
}

export function SkillsPortfolioSection({onRequestSimilar}: SkillsPortfolioSectionProps) {
  const [skillFilter, setSkillFilter] = useState<'All' | SkillItem['category']>('All');
  const [categoryFilter, setCategoryFilter] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<'details' | 'demo'>('details');

  const visibleSkills = useMemo(() => {
    if (skillFilter === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === skillFilter);
  }, [skillFilter]);

  const visibleProjects = useMemo(() => {
    if (categoryFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === categoryFilter);
  }, [categoryFilter]);

  const openModal = (project: ProjectItem, mode: 'details' | 'demo') => {
    setModalMode(mode);
    setActiveProject(project);
  };

  return (
    <>
      {/* Skills & Technologies */}
      <section
        id="skills"
        className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#0B0F17]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Core Toolkit
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
                Skills &amp; Technologies
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                Focused on practical, dependable technologies used to build fast, responsive, and maintainable websites. No inflated ratings &mdash; just the tools I work with every day.
              </p>
            </div>

            {/* Interactive Skill Group Filter */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F3F4F6] p-1 dark:bg-[#151C29]"
            >
              {SKILL_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === group}
                  onClick={() => setSkillFilter(group)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    skillFilter === group
                      ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                      : 'text-[#4B5563] hover:text-[#0B0F19] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {visibleSkills.map((skill, idx) => (
              <div
                key={skill.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-5 transition-colors duration-150 hover:border-[#1D4ED8]/35 dark:border-[#1F2937] dark:bg-[#0F141E] dark:hover:border-[#3B82F6]/45"
              >
                <div>
                  <p className="font-mono text-xs text-[#6B7280] tabular-nums dark:text-[#64748B]">
                    {String(idx + 1).padStart(2, '0')}. · {skill.focusArea}
                  </p>
                  <h3 className="font-display mt-3 text-base font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                    {skill.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[11px] font-medium text-[#6B7280] dark:border-[#1F2937] dark:text-[#64748B]">
                  {skill.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Sample Projects */}
      <section
        id="projects"
        className="border-b border-[#E5E7EB] bg-[#FAFAFB] py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#07090E]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Sample Concepts &amp; Layout Showcase
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
                Selected Portfolio Samples
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                These clearly labeled sample projects illustrate the visual direction, structure, and responsiveness available across industries. Replace them anytime with your live client websites.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F3F4F6] p-1.5 dark:bg-[#151C29]"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={categoryFilter === category}
                onClick={() => setCategoryFilter(category)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  categoryFilter === category
                    ? 'bg-white text-[#0B0F19] shadow-sm dark:bg-[#0F141E] dark:text-[#F8FAFC]'
                    : 'text-[#4B5563] hover:text-[#0B0F19] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-colors duration-200 hover:border-[#1D4ED8]/40 dark:border-[#1F2937] dark:bg-[#0F141E] dark:hover:border-[#3B82F6]/50"
              >
                <button
                  type="button"
                  onClick={() => openModal(project, 'demo')}
                  aria-label={`Preview ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5E7EB] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8] dark:border-[#1F2937]"
                >
                  {project.previewType === 'image' ? (
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <AgencyMockupPreview />
                  )}
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
                    {project.sampleLabel} · {project.category}
                  </p>

                  <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                    {project.shortDescription}
                  </p>

                  <p className="mt-4 text-xs text-[#6B7280] dark:text-[#64748B]">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#E5E7EB] pt-4 dark:border-[#1F2937]">
                    <button
                      type="button"
                      onClick={() => openModal(project, 'demo')}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#3B82F6] dark:text-[#07090E] dark:hover:bg-[#60A5FA]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(project, 'details')}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-3 text-xs font-semibold text-[#0B0F19] transition-colors hover:bg-[#F3F4F6] dark:border-[#334155] dark:bg-[#07090E] dark:text-[#F8FAFC] dark:hover:bg-[#151C29]"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Project Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white px-6 py-5 text-sm dark:border-[#1F2937] dark:bg-[#0F141E]">
            <p className="text-[#4B5563] dark:text-[#94A3B8]">
              Looking for a custom layout built specifically for your business category?
            </p>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
            >
              Discuss your project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ProjectModal
        project={activeProject}
        mode={modalMode}
        onModeChange={setModalMode}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={(project) => {
          setActiveProject(null);
          onRequestSimilar(project);
        }}
      />
    </>
  );
}
