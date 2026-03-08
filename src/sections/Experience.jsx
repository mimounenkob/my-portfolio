import Container from "../components/Container";
import Reveal from "../components/Reveal";
import { content } from "../data/content";

function Badge({ children }) {
  return (
    <span className="rounded-full border border-slate-700 bg-slate-900/40 px-3 py-1 text-xs text-slate-200">
      {children}
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-10">
      <Container>
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Experience
          </h2>
          <p className="mt-2 text-slate-300">
            A timeline of what I’ve worked on recently.
          </p>

          <div className="mt-8">
            <div className="relative">
              {/* vertical line */}
              <div className="absolute left-4 top-0 h-full w-px bg-slate-700/70" />

              <div className="space-y-6">
                {content.experiences.map((exp, idx) => (
                  <div key={`${exp.role}-${idx}`} className="relative pl-12">
                    {/* dot */}
                    <div className="absolute left-[9px] top-6 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_4px_rgba(99,102,241,0.15)]" />

                    <div className="rounded-3xl border border-slate-700 bg-slate-800/60 p-6 shadow-sm backdrop-blur transition hover:border-slate-600">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-50">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-slate-400">
                            {exp.company}
                            {exp.location ? ` · ${exp.location}` : ""}
                          </p>
                        </div>

                        <div className="text-sm text-slate-400 sm:text-right">
                          {exp.period}
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-slate-300">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      {exp.highlights?.length ? (
                        <ul className="mt-4 space-y-2 text-sm text-slate-300">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex gap-2">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {/* Skills */}
                      {exp.skills?.length ? (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.skills.map((s) => (
                            <Badge key={s}>{s}</Badge>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}