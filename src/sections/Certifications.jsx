import { useState } from "react";
import Container from "../components/Container";
import Reveal from "../components/Reveal";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";

const certifications = [
  {
    title: "Git and GitHub",
    image: img2,
  },
  {
    title: "Advanced SQL for Data Engineering",
    image: img3,
  },
  {
    title: "Introduction to Data and Data Science",
    image: img4,
  },
  {
    title: "Machine Learning in Python",
    image: img5,
  },
];

export default function Certifications() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="certifications" className="py-10">
      <Container>
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Certifications
          </h2>
          <p className="mt-2 text-slate-300">
            A few certifications that support my background in AI, data, and engineering.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {certifications.map((cert) => (
              <button
                key={cert.title}
                onClick={() => setSelectedImage(cert)}
                className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-800/60 text-left shadow-sm backdrop-blur transition hover:scale-[1.02] hover:border-slate-500"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-64 w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-sm font-medium text-slate-200">{cert.title}</p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </Container>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="max-h-[90vh] max-w-5xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[85vh] w-full object-contain"
            />
            <div className="flex items-center justify-between p-4">
              <p className="text-sm font-medium text-slate-200">
                {selectedImage.title}
              </p>
              <button
                onClick={() => setSelectedImage(null)}
                className="rounded-xl bg-primary px-4 py-2 text-sm text-white hover:bg-accent"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}