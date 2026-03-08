import Container from "./Container";
import { content } from "../data/content";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-black/30 backdrop-blur">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">

          {/* Left side */}
          <div className="text-sm text-slate-400">
            © {new Date().getFullYear()} {content.name}
          </div>

          {/* Center */}
          <div className="text-xs text-slate-500">
            Built with React · Vite · Tailwind
          </div>

          {/* Right side */}
          <div className="flex gap-3">
            {/* <a
              href={content.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
            >
              GitHub
            </a> */}

            <a
              href={content.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
            >
              LinkedIn
            </a>

            <a
              href="#top"
              className="rounded-lg bg-primary px-3 py-1 text-xs text-white hover:bg-accent"
            >
              Top ↑
            </a>
          </div>

        </div>
      </Container>
    </footer>
  );
}