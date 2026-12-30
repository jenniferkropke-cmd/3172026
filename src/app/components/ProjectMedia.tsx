import type { ProjectMediaItem } from "../data/creative-projects";

export function ProjectMedia({ media }: { media: ProjectMediaItem[] }) {
  return (
    <section className="mt-14" aria-labelledby="project-media">
      <h2 id="project-media" className="text-3xl font-bold mb-3">Selected work</h2>
      <p className="text-gray-600 mb-6">A closer look at the visual work, production materials and creative campaigns behind this project.</p>
      <div className="grid sm:grid-cols-2 gap-6">
        {media.map(item => (
          <figure key={item.title} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="bg-slate-950 flex items-center justify-center">
              {item.video ? (
                <video className="w-full h-80 object-contain" controls playsInline preload="none" poster={item.image} aria-label={item.alt}>
                  <source src={item.video} type="video/mp4" />
                  Your browser does not support this video preview.
                </video>
              ) : (
                <a href={item.image} target="_blank" rel="noreferrer" className="block w-full" aria-label={"View image: "+item.title}>
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="w-full h-80 object-contain" />
                </a>
              )}
            </div>
            <figcaption className="p-5">
              <h3 className="font-semibold text-lg text-slate-900">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
