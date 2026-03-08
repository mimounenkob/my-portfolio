import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Container from "../components/Container";

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      const formData = new FormData(formRef.current);
      const templateParams = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        message: formData.get("message"),
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

      setStatus("Message sent ✅ I will reply soon.");
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setStatus("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-10">
      <Container>
        <div className="rounded-3xl border border-slate-700 bg-slate-800/60 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Contact
          </h2>
          <p className="mt-2 text-slate-300">
            Send me a message and I’ll reply soon.
          </p>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="mx-auto mt-6 grid max-w-xl gap-3"
          >
            <input
              name="name"
              placeholder="Name"
              required
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-slate-100 placeholder-slate-400 focus:border-primary focus:outline-none"
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-slate-100 placeholder-slate-400 focus:border-primary focus:outline-none"
            />

            <input
              name="phone"
              placeholder="Phone (optional)"
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-slate-100 placeholder-slate-400 focus:border-primary focus:outline-none"
            />

            <textarea
              name="message"
              placeholder="Message"
              required
              rows={5}
              className="rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-slate-100 placeholder-slate-400 focus:border-primary focus:outline-none"
            />

            <button
              disabled={loading}
              className="rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white hover:bg-accent disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send"}
            </button>

            {status && <p className="text-sm text-slate-300">{status}</p>}
          </form>
        </div>
      </Container>
    </section>
  );
}