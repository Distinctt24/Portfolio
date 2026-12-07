export default function Hero() {
  return (
    <section id="home" className="border-b border-white/8 py-16 sm:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left: Direct Editorial Intro */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-[#141414] px-3 py-1 text-xs text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Open to web &amp; frontend roles</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            John Christian Lagarde
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400">
            College student passionate about web and game development, building
            responsive React apps and interactive Roblox experiences. Focused on
            clean interfaces, TypeScript, and turning ideas into real, playable
            projects.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-neutral-200"
            >
              View Projects
            </a>
            <a
              href="/Lagarde-John-Christian-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 bg-[#141414] px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-white/25 hover:text-white"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right: Reference-Style Profile Overview Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/8 bg-[#111111] p-5">
            <div className="flex items-center gap-4">
              <img
                src="/images/profile.png"
                alt="John Christian Lagarde"
                className="h-16 w-16 rounded-xl border border-white/8 bg-[#1A1A1A] object-cover"
              />
              <div>
                <p className="text-sm font-medium text-white">
                  John Christian Lagarde
                </p>
                <p className="mt-0.5 text-xs text-neutral-400">
                  Web Developer &amp; Game Creator
                </p>
                <p className="mt-1 text-xs text-neutral-500">Philippines</p>
              </div>
            </div>

            {/* Nested Metric Sub-Cards (Reference Style) */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/6 bg-[#171717] p-3.5">
                <div className="h-0.5 w-6 rounded-full bg-neutral-500" />
                <p className="mt-2.5 text-xs text-neutral-400">Primary Stack</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  React &amp; TS
                </p>
              </div>
              <div className="rounded-xl border border-white/6 bg-[#171717] p-3.5">
                <div className="h-0.5 w-6 rounded-full bg-emerald-400" />
                <p className="mt-2.5 text-xs text-neutral-400">Shipped Work</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Web &amp; Roblox
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
