import { CircleDot, Users } from "lucide-react";

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const sectionLinks = [
  ["overview", "Overview"],
  ["evidence", "Match reports"],
  ["demo", "Demo"],
];

const humanize = (value) =>
  value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
    <p className="pt-1 text-xs font-bold uppercase tracking-[0.22em] text-primary">
      {eyebrow}
    </p>
    <div className="max-w-3xl">
      <h2 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          {description}
        </p>
      )}
    </div>
  </div>
);

const ResultsBand = ({ results }) => (
  <div className="mt-8 grid grid-cols-2 border-l border-t border-border/70 md:grid-cols-4">
    {Object.entries(results).map(([key, value]) => (
      <div
        key={key}
        className="min-h-28 border-b border-r border-border/70 bg-surface/20 p-4 md:p-5"
      >
        <p className="text-2xl font-bold text-foreground md:text-3xl">{value}</p>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          {humanize(key)}
        </p>
      </div>
    ))}
  </div>
);

const VisualEvidence = ({ visualizations }) => (
  <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
    {visualizations.map((item) => (
      <figure
        key={item.image}
        className={`overflow-hidden rounded-lg border border-border/70 bg-surface/20 ${
          item.layout === "portrait"
            ? "xl:col-span-2"
            : "md:col-span-2 xl:col-span-3"
        }`}
      >
        <img
          src={assetUrl(item.image)}
          alt={item.title}
          loading="lazy"
          className={`w-full object-contain ${
            item.layout === "portrait"
              ? "aspect-[210/297] bg-surface"
              : "h-auto bg-background"
          }`}
        />
        <figcaption className="border-t border-border/60 p-5">
          <p className="text-base font-bold text-foreground">{item.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        </figcaption>
      </figure>
    ))}
  </div>
);

const ProjectDemo = ({ demos, poster }) => {
  if (!demos?.length) return null;
  const demo = demos[0];

  return (
    <section id="demo" className="border-t border-border/60 py-12 md:py-16">
      <SectionHeading
        eyebrow="Match demo"
        title="Morocco vs Haiti"
        description="Follow the movement off the ball as Morocco builds an attack."
      />
      <div className="mt-8 overflow-hidden rounded-lg border border-border/70 bg-background">
        <video
          controls
          playsInline
          preload="metadata"
          poster={assetUrl(poster)}
          className="aspect-video w-full object-contain"
        >
          <source src={assetUrl(demo.video)} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="grid gap-3 border-x border-b border-border/70 bg-surface/20 p-5 md:grid-cols-[220px_minmax(0,1fr)] md:p-6">
        <p className="text-sm font-bold text-foreground">TactiVision match review</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{demo.description}</p>
      </div>
    </section>
  );
};

export const TactiVisionProjectStory = ({ project }) => {
  return (
    <div className="mx-auto max-w-6xl">
      <nav
        aria-label="TactiVision project sections"
        className="-mx-6 overflow-x-auto border-y border-border/70 bg-surface/15 px-6"
      >
        <div className="flex min-w-max items-center">
          <span className="mr-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Project index
          </span>
          {sectionLinks.map(([target, label]) => (
            <button
              key={target}
              type="button"
              onClick={() => {
                document
                  .getElementById(target)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="border-b-2 border-transparent px-4 py-4 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <section id="overview" className="scroll-mt-32 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Product overview
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-foreground md:text-5xl">
              Where did the space open up?
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {project.description}
          </p>
        </div>
        {project.results && <ResultsBand results={project.results} />}
      </section>

      {project.visualizations?.length > 0 && (
        <section id="evidence" className="scroll-mt-32 border-t border-border/60 py-12 md:py-16">
          <SectionHeading
            eyebrow="Match reports"
            title="Tunisia vs Netherlands"
            description="Compare the passing map with the heatmap. Did the team play through the areas where its players spent the most time?"
          />
          <VisualEvidence visualizations={project.visualizations} />
        </section>
      )}

      <ProjectDemo demos={project.demos} poster={project.image} />

      <section className="border-t border-border/60 py-12">
        <div className="flex items-center gap-3 text-primary">
          <Users className="h-5 w-5" />
          <h2 className="text-xs font-bold uppercase tracking-[0.18em]">Project credit</h2>
        </div>
        <p className="mt-4 text-xl font-bold text-foreground">
          {project.team.join(", ")} · {project.role}
        </p>
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <CircleDot className="h-3.5 w-3.5 text-emerald-500" />
          {project.company} · {project.period}
        </div>
      </section>
    </div>
  );
};
