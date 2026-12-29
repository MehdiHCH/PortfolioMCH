import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Play, Users } from 'lucide-react';
import { getProjectBySlug } from '@/data/projectsData';
import { DemosSection } from '@/components/DemosSection';
import { TactiVisionProjectStory } from '@/components/TactiVisionProjectStory';
import { ProjectResults, ProjectVisualizations } from '@/components/ProjectShowcase';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return (
    <main className="flex min-h-screen items-center justify-center px-6 text-center">
      <div className="space-y-5"><h1 className="text-4xl font-bold">Project not found</h1><Link to="/" className="inline-flex items-center gap-2 text-primary"><ArrowLeft className="h-4 w-4" />Back to projects</Link></div>
    </main>
  );
  const isTactiVision = project.slug === 'tactivision-football-analytics';
  const highlights = project.features || project.keyAchievements || [];
  return (
    <main className="min-h-screen overflow-x-clip pb-20 pt-32">
      <div className="container relative z-10 mx-auto px-6">
        <Link to="/" className="glass mb-8 inline-flex items-center gap-2 rounded-lg px-4 py-2 transition-colors hover:text-primary"><ArrowLeft className="h-5 w-5" />Back to projects</Link>
        <header className="mx-auto mb-12 max-w-6xl space-y-6">
          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-6xl">{project.title}</h1>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">{[project.company, project.period, project.location, project.role].filter(Boolean).map((item) => <span key={item}>{item}</span>)}</div>
          <div className="glass glow-border overflow-hidden rounded-2xl"><img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.title} className="h-auto w-full" /></div>
          <div className="flex flex-wrap items-center gap-3">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-border/50 bg-surface px-4 py-2 text-xs font-semibold text-muted-foreground">{tag}</span>)}</div>
          {project.demos?.length > 0 && <button type="button" onClick={() => document.getElementById(isTactiVision ? 'demo' : 'project-demos')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"><Play className="h-4 w-4" />Watch the demo</button>}
        </header>
        {isTactiVision ? <TactiVisionProjectStory project={project} /> : (
          <div className="mx-auto max-w-6xl space-y-14">
            <section className="max-w-4xl space-y-4"><p className="text-xs font-bold uppercase tracking-widest text-primary">Project overview</p><h2 className="text-3xl font-bold">What the project delivers</h2><p className="text-lg leading-relaxed text-muted-foreground">{project.overview || project.description}</p></section>
            {highlights.length > 0 && <section className="grid gap-4 md:grid-cols-2" aria-label="Project capabilities">{highlights.map((item) => <div key={item} className="glass flex items-start gap-3 rounded-2xl border border-border/50 p-5"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" /><p className="leading-relaxed text-muted-foreground">{item}</p></div>)}</section>}
            <ProjectResults results={project.results} />
            <ProjectVisualizations visualizations={project.visualizations} />
            {project.demos?.length > 0 && <div id="project-demos" className="scroll-mt-28"><DemosSection demos={project.demos} projectTitle={project.title} /></div>}
            {project.team?.length > 0 && <section className="border-t border-border/50 pt-8"><h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary"><Users className="h-5 w-5" />Project credits</h2><p className="text-muted-foreground">{project.team.join(', ')}</p></section>}
          </div>
        )}
        <section className="glass mx-auto mt-14 flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl p-7 md:flex-row md:items-center"><div><h2 className="text-xl font-bold">Interested in a collaboration?</h2><p className="mt-2 text-sm text-muted-foreground">Let's discuss your use case and the results you need.</p></div><a href="mailto:mehdihicham736@gmail.com" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">Get in touch<ArrowUpRight className="h-4 w-4" /></a></section>
      </div>
    </main>
  );
};
