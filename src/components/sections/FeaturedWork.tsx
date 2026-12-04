import { Section } from "@/components/ui/Section";
import { ProjectImageCarousel } from "@/components/sections/ProjectImageCarousel";
import { profile } from "@/content/profile";

export function FeaturedWork() {
  return (
    <Section id="work" eyebrow="Selected projects" title="Systems evaluated, improved, and shipped">
      <div className="grid gap-5 md:grid-cols-2">
        {profile.featuredWork.map((item, index) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-[1.25rem] border border-line bg-card shadow-[0_20px_60px_rgba(2,12,23,0.12)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_70px_rgba(34,140,180,0.12)]"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-bg-elevated">
              <ProjectImageCarousel title={item.title} images={item.images} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/65 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-[#07111f]/55 px-3 py-1.5 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(102,216,255,.8)]" />
                <p className="text-[9px] font-semibold tracking-[0.16em] text-white uppercase">
                  {item.category}
                </p>
              </div>
              {item.href && (
                <a
                  href={item.href}
                  aria-label={`View ${item.title}`}
                  className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full border border-white/20 bg-[#07111f]/55 text-sm text-white backdrop-blur-md transition-all hover:border-accent hover:bg-accent hover:text-on-accent"
                >
                  ↗
                </a>
              )}
            </div>

            <div className="p-6 md:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[9px] font-semibold tracking-[0.18em] text-accent/80 uppercase">
                  Project / {String(index + 1).padStart(2, "0")}
                </p>
                <p className="text-xs text-muted">{item.duration}</p>
              </div>

              <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.035em] text-fg md:text-[1.75rem]">
                {item.title}
              </h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-muted">
                {item.summary}
              </p>

              <div className="mt-5 flex items-end justify-between gap-5 border-t border-line pt-5">
                <ul className="flex flex-wrap gap-2">
                  {item.tags.slice(0, 3).map((tag) => (
                    <li key={tag} className="rounded-full border border-line px-2.5 py-1 text-[9px] font-medium tracking-[0.08em] text-muted uppercase">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="shrink-0 text-right">
                  <p className="text-[9px] font-semibold tracking-[0.16em] text-muted uppercase">Result</p>
                  <p className="mt-1 max-w-44 text-sm font-semibold leading-5 text-accent">{item.result}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
