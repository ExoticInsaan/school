export default function Loading() {
  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl animate-pulse space-y-6 px-4 py-10">
        <div className="space-y-2">
          <div className="h-3 w-16 rounded bg-indigo-200" />
          <div className="h-8 w-56 rounded bg-indigo-200" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[0, 1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl bg-white ring-1 ring-indigo-100" />)}
        </div>
        <div className="h-64 rounded-2xl bg-white ring-1 ring-indigo-100" />
      </div>
    </section>
  );
}
