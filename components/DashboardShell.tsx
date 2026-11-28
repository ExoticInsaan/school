export default function DashboardShell({
  title,
  name,
  children,
}: {
  title: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">{title}</p>
            <h1 className="font-serif text-3xl font-bold text-indigo-950">Welcome, {name}</h1>
          </div>
          <form action="/auth/signout" method="post">
            <button className="rounded-full border border-indigo-300 px-5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-900 hover:text-white">
              Sign out
            </button>
          </form>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
