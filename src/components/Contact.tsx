import { useState, type FormEvent } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-16">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Context Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#111111] p-6 lg:col-span-5">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Contact
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              Have a project, freelance inquiry, or role in mind? Send a message
              directly or reach out through the links below.
            </p>
          </div>

          <div className="mt-8 space-y-2.5 border-t border-white/6 pt-5 text-sm">
            <a
              href="mailto:your.email@example.com"
              className="flex items-center justify-between rounded-lg bg-[#171717] px-3.5 py-2.5 text-neutral-300 transition hover:text-white"
            >
              <span>Email</span>
              <span className="text-xs text-neutral-500">
                lagardejohnchristian@gmail.com
              </span>
            </a>
            <a
              href="https://github.com/Distinctt24"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg bg-[#171717] px-3.5 py-2.5 text-neutral-300 transition hover:text-white"
            >
              <span>GitHub</span>
              <span className="text-xs text-neutral-500">Visit</span>
            </a>
            <a
              href="https://www.linkedin.com/in/lagarde-john-christian-m-8747b4362/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg bg-[#171717] px-3.5 py-2.5 text-neutral-300 transition hover:text-white"
            >
              <span>LinkedIn</span>
              <span className="text-xs text-neutral-500">Visit</span>
            </a>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="rounded-2xl border border-white/8 bg-[#111111] p-6 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium text-neutral-400"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-white/8 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition focus:border-white/40"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-neutral-400"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-lg border border-white/8 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition focus:border-white/40"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium text-neutral-400"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full rounded-lg border border-white/8 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition focus:border-white/40"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-neutral-200"
              >
                Send Message
              </button>

              {submitted && (
                <span className="text-xs text-emerald-400">Message sent.</span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
