export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-neutral-500 sm:flex-row">
        <p>&copy; {year} John Christian Lagarde</p>
        <p>Built with React &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
