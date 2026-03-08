import Container from "../components/Container";
import { content } from "../data/content";
import Reveal from "../components/Reveal";
import { motion } from "framer-motion";

function Tag({ children }) {
  return (
    <span className="rounded-full border border-slate-700 bg-slate-900/40 px-2 py-0.5 text-xs text-slate-200">
      {children}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-10">
      <Container>
        <Reveal>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
          Projects
        </h2>
        <p className="mt-2 text-slate-300">A few things I’ve built recently.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {content.projects.map((p) => (
            <motion.div
              key={p.name}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-3xl border border-slate-700 bg-slate-800/60 p-6 shadow-sm transition hover:border-slate-600"
            >
              <h3 className="text-lg font-semibold text-slate-50">{p.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-sm">

                {p.live && (
                  <a
                    className="rounded-xl bg-primary px-3 py-2 text-white hover:bg-accent"
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live
                  </a>
                )}

                {p.code && (
                  <a
                    className="rounded-xl border border-slate-700 px-3 py-2 text-slate-100 hover:bg-slate-800"
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Code
                  </a>
                )}

                {p.article && (
                  <a
                    className="rounded-xl border border-slate-700 px-3 py-2 text-slate-100 hover:bg-slate-800"
                    href={p.article}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Article Link
                  </a>
                )}

              </div>
            </motion.div>
          ))}
        </div>
        </Reveal>
      </Container>
    </section>
  );
}