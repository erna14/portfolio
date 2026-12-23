"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { InputTextField, TextAreaField } from "@/components/form";
import MagneticButton from "@/components/ui/MagneticButton";
import SplitText from "@/components/ui/SplitText";
import { sendContactMessage } from "@/api/contact";
import { contactEmail, socialLinks } from "@/data/constants";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactFormSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleChange =
    (field: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setError(null);

    try {
      await sendContactMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-shell section-pad border-t border-[var(--line)]">
      <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <SplitText
            text="If the product needs a sharper interface, let’s talk."
            className="display-title mt-5 max-w-xl text-4xl md:text-6xl"
          />
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[var(--fg-soft)] md:text-base">
            I work with teams and clients who care about the quality of the
            frontend — the structure, the motion, and the details people feel.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href={`mailto:${contactEmail}`}
              className="font-display text-2xl text-[var(--fg)] transition-colors hover:text-[var(--accent)] md:text-3xl"
              data-cursor="active"
            >
              {contactEmail}
            </a>
            <div className="flex flex-wrap gap-4 text-sm">
              {socialLinks
                .filter((link) => link.label !== "Email")
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                    data-cursor="active"
                  >
                    {link.label}
                  </a>
                ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative flex flex-col gap-6">
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.company}
              onChange={handleChange("company")}
            />
          </div>
          <InputTextField
            label="Name"
            name="name"
            autoComplete="name"
            required
            placeholder="Your name"
            value={form.name}
            onChange={handleChange("name")}
          />
          <InputTextField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={handleChange("email")}
          />
          <TextAreaField
            label="Message"
            name="message"
            required
            placeholder="Project, timeline, and what you need."
            value={form.message}
            onChange={handleChange("message")}
          />

          <MagneticButton type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send message"}
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </MagneticButton>

          {status === "success" && (
            <p className="text-sm text-[var(--accent)]" role="status">
              Message sent. I will get back to you soon.
            </p>
          )}
          {status === "error" && error && (
            <p className="text-sm text-red-300" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
