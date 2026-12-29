const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
const humanize = (value) => value.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase());

export const ProjectResults = ({ results }) => {
  if (!results || !Object.keys(results).length) return null;
  return (
    <section className="space-y-6" aria-label="Selected project results">
      <h2 className="text-3xl font-bold">Selected results</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Object.entries(results).map(([key, value]) => (
          <div key={key} className="glass rounded-2xl border border-border/50 p-5">
            <p className="text-2xl font-bold text-primary md:text-3xl">{value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{humanize(key)}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Results refer to the project evaluation and examples shown.</p>
    </section>
  );
};

export const ProjectVisualizations = ({ visualizations = [] }) => {
  if (!visualizations.length) return null;
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Project in action</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {visualizations.map((item) => (
          <figure key={item.image} className="glass overflow-hidden rounded-2xl border border-border/50">
            <img src={assetUrl(item.image)} alt={item.title} loading="lazy" className="h-auto w-full bg-background object-contain" />
            <figcaption className="space-y-2 border-t border-border/50 p-5">
              {item.match && <p className="text-xs font-semibold uppercase tracking-wider text-primary">{item.match}</p>}
              <h3 className="text-lg font-bold">{item.title}</h3>
              {item.description && <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
