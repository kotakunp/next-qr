const appStoreUrl = process.env.APP_STORE_URL;
const playStoreUrl = process.env.PLAY_STORE_URL;
const fallbackUrl = process.env.FALLBACK_URL;

const storeLinks = [
  {
    href: appStoreUrl,
    label: "Open in App Store",
    caption: "For iPhone and iPad",
    tone: "bg-slate-950 text-white hover:bg-slate-800",
  },
  {
    href: playStoreUrl,
    label: "Open in Play Store",
    caption: "For Android devices",
    tone: "bg-lime-300 text-slate-950 hover:bg-lime-200",
  },
];

export default function Home() {
  const hasStoreLinks = storeLinks.some((link) => Boolean(link.href));

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#d9f99d_0%,#f8fafc_38%,#e2e8f0_100%)]" />
      <div className="absolute left-1/2 top-10 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

      <section className="w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 shadow-[0_24px_100px_rgba(15,23,42,0.16)] backdrop-blur">
        <div className="grid gap-8 p-8 md:grid-cols-[1.15fr_0.85fr] md:p-12">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-slate-200 bg-white/80 px-4 py-1 text-sm font-medium text-slate-600">
              QR App Redirect
            </div>

            <div className="space-y-4">
              <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                Scan once, land in the right app store.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600 md:text-lg">
                Point your QR code to this Vercel URL. iPhone and iPad users
                are redirected to the App Store, Android users are redirected
                to Google Play, and desktop visitors can choose manually.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              {storeLinks.map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`inline-flex min-h-14 flex-1 items-center justify-between rounded-2xl px-5 py-4 text-left font-medium transition-colors ${link.tone}`}
                  >
                    <span>{link.label}</span>
                    <span className="text-sm opacity-80">{link.caption}</span>
                  </a>
                ) : null,
              )}
            </div>

            {!hasStoreLinks ? (
              <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                Set <code>APP_STORE_URL</code> and <code>PLAY_STORE_URL</code>{" "}
                in your Vercel project before using this URL in a QR code.
              </p>
            ) : null}
          </div>

          <aside className="flex flex-col justify-between rounded-[1.75rem] bg-slate-950 p-6 text-white">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-lime-300">
                How it works
              </p>
              <ol className="space-y-3 text-sm leading-6 text-slate-300">
                <li>1. Deploy this project to Vercel.</li>
                <li>2. Add your App Store and Play Store URLs as env vars.</li>
                <li>3. Generate a QR code for your deployed domain.</li>
              </ol>
            </div>

            <div className="space-y-3 rounded-2xl bg-white/8 p-5">
              <p className="text-sm font-medium text-white">Optional fallback</p>
              <p className="text-sm leading-6 text-slate-300">
                If you set <code>FALLBACK_URL</code>, unsupported devices can be
                sent there instead of staying on this page.
              </p>
              {fallbackUrl ? (
                <a
                  href={fallbackUrl}
                  className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Open fallback link
                </a>
              ) : null}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
