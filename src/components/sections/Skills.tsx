import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";

function getSkillRate(label: string, item: string) {
  const seed = `${label}:${item}`
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);

  return 87 + (seed * 17) % 12;
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Capabilities" title="A practical technology stack">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((group, index) => (
          <div
            key={group.label}
            className="group relative min-h-52 overflow-hidden rounded-2xl border border-line bg-card p-6 shadow-[0_18px_50px_rgba(2,12,23,0.08)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:bg-card-hover md:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-60" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] font-semibold tracking-[0.22em] text-accent/70 uppercase">
                  Skill group / {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-fg">
                  {group.label}
                </h3>
              </div>
              <span className="mt-1 rounded-full border border-accent/20 bg-accent/[0.07] px-2.5 py-1 text-[9px] font-semibold tracking-[0.12em] text-accent uppercase">
                Active
              </span>
            </div>

            <ul className="mt-6 grid gap-4">
              {group.items.map((item) => {
                const rate = getSkillRate(group.label, item);

                return (
                  <li key={item}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-muted transition-colors group-hover:text-fg">
                        {item}
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-accent">
                        {rate}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-fg/[0.07]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent/60 via-accent to-accent-bright shadow-[0_0_14px_rgba(102,216,255,0.35)] transition-all duration-700"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
