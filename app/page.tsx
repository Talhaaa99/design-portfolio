export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-20 sm:px-12">
      <section className="space-y-8">
        <p className="accent-text text-sm font-medium uppercase tracking-[0.18em]">
          App Router Starter
        </p>
        <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
          Bold interfaces start with a focused design system.
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-secondary">
          This placeholder page is wired to a global dark theme, custom Tailwind
          tokens, and reusable accent utilities for highlights and hover states.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="accent-hover rounded-full border border-accent px-5 py-2.5 font-semibold text-accent">
            Accent Action
          </button>
          <span className="accent-highlight rounded-full border px-4 py-2 text-sm text-foreground">
            Accent Highlight
          </span>
        </div>
      </section>
    </main>
  );
}
