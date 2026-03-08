import { useEffect, useMemo, useState } from "react";
import Container from "./Container";
import { content } from "../data/content";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../assets/img6.png";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience"},
  { label: "About", href: "#about"},
  { label: "Contact", href: "#contact" },
  { label: "Certifications", href: "#certifications" },
];

function getIdFromHash(hash) {
  return (hash || "").replace("#", "");
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  const sectionIds = useMemo(
    () => ["top", "projects", "about", "contact"],
    []
  );

  // Close menu on Escape
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Prevent background scroll when menu is open (mobile)
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  // Active section highlight (scroll spy)
  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // Pick the most visible section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));

        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5],
        // This helps detection feel natural with a sticky navbar
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sectionIds]);

  function goTo(hash) {
    setOpen(false);
    const id = getIdFromHash(hash);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.location.hash = hash;
  }

  function LinkDesktop({ href, children }) {
    const id = getIdFromHash(href);
    const isActive = active === id;

    return (
      <button
        onClick={() => goTo(href)}
        className={[
          "relative text-sm transition",
          isActive ? "text-primary" : "text-slate-200 hover:text-primary",
        ].join(" ")}
      >
        {children}
        {/* Active underline */}
        <span
          className={[
            "absolute -bottom-2 left-0 h-[2px] w-full rounded-full transition",
            isActive ? "bg-primary opacity-100" : "bg-primary opacity-0",
          ].join(" ")}
        />
      </button>
    );
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-slate-800/70 bg-black/30 backdrop-blur">
        <Container>
          <div className="flex h-14 items-center justify-between">
           <button
              onClick={() => goTo("#top")}
              className="flex items-center gap-2 font-semibold tracking-tight text-slate-100 hover:text-accent transition"
            >
              <img
                src={logo}
                alt="logo"
                className="h-8 w-8 rounded-full border border-accent object-cover transition hover:scale-110"
              />

              <span>{content.name}</span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <LinkDesktop key={item.href} href={item.href}>
                  <span className="inline-flex items-center gap-2">
                    <span aria-hidden className="opacity-80">
                      {item.icon}
                    </span>
                    {item.label}
                  </span>
                </LinkDesktop>
              ))}

            </nav>

            {/* Mobile button */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden rounded-xl border border-slate-700 bg-slate-900/30 px-3 py-2 text-slate-100 hover:bg-slate-900/50 transition"
            >
              <span className="block text-sm font-semibold">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </Container>
      </div>

      {/* Mobile menu (animated) */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed left-0 right-0 top-14 border-b border-slate-800 bg-black/70 backdrop-blur md:hidden"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <Container>
                <div className="flex flex-col gap-2 py-4">
                  {navItems.map((item, idx) => (
                    <motion.button
                      key={item.href}
                      onClick={() => goTo(item.href)}
                      className={[
                        "text-left rounded-xl px-3 py-3 transition",
                        active === getIdFromHash(item.href)
                          ? "bg-slate-900/50 text-primary"
                          : "text-slate-100 hover:bg-slate-900/50",
                      ].join(" ")}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ delay: 0.03 * idx }}
                    >
                      <span className="inline-flex items-center gap-3">
                        <span aria-hidden className="opacity-80">
                          {item.icon}
                        </span>
                        {item.label}
                      </span>
                    </motion.button>
                  ))}


                </div>
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}