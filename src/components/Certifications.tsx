import { certifications } from "./data/certifications";

const CREDLY_WALLET_URL =
  "https://www.credly.com/users/lagarde-john-christian-m/badges/credly";

export default function Certifications() {
  return (
    <section id="certifications" className="border-b border-white/8 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Certifications
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Completed courses and verified credentials.
          </p>
        </div>

        <a
          href={CREDLY_WALLET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-xs font-medium text-neutral-400 transition hover:text-white sm:inline-flex sm:items-center sm:gap-1"
        >
          <span>Credly Wallet</span>
          <span aria-hidden="true"></span>
        </a>
      </div>

      {/* Compact Ledger Panel */}
      <div className="divide-y divide-white/6 overflow-hidden rounded-2xl border border-white/8 bg-[#111111]">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col justify-between gap-4 p-5 transition hover:bg-[#161616] sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-white">
                  {cert.title}
                </h3>
                <span className="text-xs text-neutral-500">&bull;</span>
                <span className="text-xs text-neutral-400">{cert.issuer}</span>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#1B1B1B] px-2 py-0.5 text-[11px] text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 sm:shrink-0">
              <span className="text-xs tabular-nums text-neutral-500">
                Issued {cert.date}
              </span>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/8 bg-[#171717] px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-white/25 hover:text-white"
                >
                  Verify
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
