import Container from "../components/Container";
import { content } from "../data/content";
import Reveal from "../components/Reveal";
import { Star, StarHalf } from "lucide-react";
import { motion } from "framer-motion";

function Tag({ children }) {
  return (
    <span className="rounded-full border border-slate-700 bg-slate-900/40 px-3 py-1 text-xs text-slate-200">
      {children}
    </span>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-800/60 p-6 backdrop-blur">
      <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div>
      <p className="text-slate-400">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <Tag key={item}>{item}</Tag>
        ))}
      </div>
    </div>
  );
}

function Stars({ value }) {
  const full = Math.floor(value);
  const half = value % 1 !== 0;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <motion.div
      className="flex gap-1"
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      {[...Array(full)].map((_, i) => (
        <Star
          key={"f" + i}
          size={16}
          // className="fill-yellow-400 text-yellow-400"
          className="fill-accent text-accent"
        />
      ))}

      {half && (
        <StarHalf
          size={16}
          className="fill-accent text-accent"
        />
      )}

      {[...Array(empty)].map((_, i) => (
        <Star key={"e" + i} size={16} className="text-slate-500" />
      ))}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-10">
      <Container>
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            About
          </h2>

          <div className="mt-6 space-y-4">

            {/* TECHNICAL SKILLS */}
            <Card title="Technical Skills">
              <div className="grid gap-6 md:grid-cols-2 text-sm text-slate-300">

                <div className="space-y-5">
                  <SkillGroup title="AI & Data" items={content.technicalSkills.ai} />
                  <SkillGroup title="Big Data" items={content.technicalSkills.bigdata} />
                  <SkillGroup
                    title="Programming Languages"
                    items={content.technicalSkills.languages}
                  />
                  <SkillGroup
                    title="Databases"
                    items={content.technicalSkills.databases}
                  />
                </div>

                <div className="space-y-5">
                  <SkillGroup
                    title="Web Development"
                    items={content.technicalSkills.web}
                  />
                  <SkillGroup
                    title="Visualization"
                    items={content.technicalSkills.visualization}
                  />
                  <SkillGroup
                    title="Cloud"
                    items={content.technicalSkills.cloud}
                  />
                  <SkillGroup
                    title="Tools"
                    items={content.technicalSkills.tools}
                  />
                </div>

              </div>
            </Card>

            {/* LANGUAGES + EDUCATION */}
            <div className="grid gap-4 md:grid-cols-2">

              <Card title="Languages">
                <div className="space-y-3 text-sm text-slate-300">

                  <div className="flex items-center justify-between">
                    <span>Tamazight</span>
                    <Stars value={5} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Arabic</span>
                    <Stars value={5} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span>French</span>
                    <Stars value={4} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span>English</span>
                    <Stars value={4} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Spanish</span>
                    <Stars value={2} />
                  </div>

                </div>
              </Card>

              <Card title="Education">
                <div className="space-y-5">

                  {content.education.map((edu) => (
                    <div key={edu.degree} className="text-sm text-slate-300">
                      <p className="font-medium text-slate-200">
                        {edu.degree}
                      </p>

                      <p>{edu.school}</p>

                      <p className="text-slate-400">
                        {edu.period} · {edu.honors}
                      </p>
                    </div>
                  ))}

                </div>
              </Card>

            </div>

          </div>
        </Reveal>
      </Container>
    </section>
  );
}