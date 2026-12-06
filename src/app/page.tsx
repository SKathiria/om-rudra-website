export default function Home() {
  return (
    <main className="min-h-screen bg-navy-950 p-10 text-white">
      <h1 className="font-display text-6xl font-bold tracking-wide text-brass-500">
        OM RUDRA METATECH
      </h1>
      <p className="mt-4 max-w-xl text-steel-300">
        Design foundation test. If you can read this in a clean sans-serif font,
        and the heading above is gold, condensed and bold, the setup works.
      </p>

      <div className="mt-10 flex gap-4">
        <div className="h-20 w-20 rounded bg-navy-800" />
        <div className="h-20 w-20 rounded bg-navy-700" />
        <div className="h-20 w-20 rounded bg-brass-300" />
        <div className="h-20 w-20 rounded bg-brass-500" />
        <div className="h-20 w-20 rounded bg-brass-600" />
      </div>
    </main>
  );
}