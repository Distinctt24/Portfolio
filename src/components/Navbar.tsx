import { useState } from "react";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#0A0A0A]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-xs font-bold text-black">
            JL
          </span>
          <span>John Lagarde</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm text-neutral-400 transition hover:bg-[#171717] hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/Lagarde-John-Christian-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 rounded-lg bg-white px-3.5 py-1.5 text-sm font-medium text-black transition hover:bg-neutral-200"
          >
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg border border-white/8 bg-[#111111] p-2 text-neutral-300 transition hover:text-white md:hidden"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-white/8 bg-[#0F0F0F] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-neutral-300 transition hover:bg-[#1A1A1A] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Lagarde-John-Christian-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
            >
              View Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
