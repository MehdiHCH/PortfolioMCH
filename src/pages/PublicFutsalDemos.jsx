import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectById } from '@/data/projectsData';
import { DemosSection } from '@/components/DemosSection';
import { ProjectResults } from '@/components/ProjectShowcase';

export const FutsalAnalysisDemos = () => {
  const project = getProjectById(1);
  return (
    <main className="min-h-screen pb-20 pt-32"><div className="container mx-auto max-w-6xl space-y-10 px-6">
      <Link to={project.link} className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2 hover:text-primary"><ArrowLeft className="h-5 w-5" />Back to project</Link>
      <header className="max-w-4xl space-y-5"><p className="text-xs font-bold uppercase tracking-widest text-primary">Futsal match review</p><h1 className="text-4xl font-bold md:text-6xl">See the match analysis in action.</h1><p className="text-lg leading-relaxed text-muted-foreground">{project.description}</p></header>
      <ProjectResults results={project.results} /><DemosSection demos={project.demos} projectTitle={project.title} />
    </div></main>
  );
};
