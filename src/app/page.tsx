export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <span className="mb-5 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
        Phase 0 · Foundation ready
      </span>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        ClientFlow OS
      </h1>
      <p className="mt-4 max-w-xl text-balance text-lg text-muted-foreground">
        CRM, proposals, invoices, and client management for freelancers,
        agencies, consultants, and small businesses.
      </p>
    </main>
  );
}
