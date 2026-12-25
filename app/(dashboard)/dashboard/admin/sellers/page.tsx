import { SellersList } from "@/components/admin/sellers-list";
export default function AdminSellersPage() {
  return (
    <main id="main-content" className="mx-auto max-w-5xl space-y-8 px-4 py-12">
      <header>
        <h1 className="text-3xl font-semibold">Seller accounts</h1>
        <p className="mt-2 text-muted-foreground">
          Review seller status and manage marketplace access.
        </p>
      </header>
      <SellersList />
    </main>
  );
}
