import { ReportsList } from "@/components/admin/reports-list";
export default function AdminReportsPage() {
  return (
    <main id="main-content" className="mx-auto max-w-5xl space-y-8 px-4 py-12">
      <header>
        <h1 className="text-3xl font-semibold">Product reports</h1>
        <p className="mt-2 text-muted-foreground">
          Review abuse reports and take action on listings.
        </p>
      </header>
      <ReportsList />
    </main>
  );
}
