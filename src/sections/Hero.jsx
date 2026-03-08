import Container from "../components/Container";
import { content } from "../data/content";
import Reveal from "../components/Reveal";

export default function Hero() {
  return (
    <section id="top" className="py-14">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-gradient-to-b from-gray-50 to-white p-10 shadow-sm text-center">
            <p className="text-sm text-gray-600">{content.location}</p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-center md:text-3xl bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              {content.name} — {content.title}
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-justify text-lg leading-relaxed text-gray-700">
              {content.hero}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white transition hover:bg-accent"
              >
                View projects
              </a>

              {/* <a
                href={content.links.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                GitHub
              </a> */}

              <a
                href={content.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}