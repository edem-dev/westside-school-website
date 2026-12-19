export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-tint px-5 py-14">
      <div className="w-full max-w-page rounded-card border-2 border-navy bg-white p-7 text-center">
        <span className="inline-block -rotate-2 rounded-pill bg-neon px-4 py-2 text-eyebrow text-navy">
          Admissions now open
        </span>
        <h1 className="mt-5 text-h1 text-navy">
          Where every young talent grows
        </h1>
        <p className="mt-4 text-body text-muted">
          We make it a place where every child is a star.
        </p>
      </div>
    </main>
  );
}
