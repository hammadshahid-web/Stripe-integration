import { AccountActions } from "@/components/account/account-actions";
import { accountCopy } from "@/content/account";

export default function AccountPage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl space-y-6 px-4 py-12">
      <header>
        <h1 className="text-3xl font-semibold">{accountCopy.title}</h1>
        <p className="mt-2 text-muted-foreground">{accountCopy.description}</p>
      </header>
      <AccountActions />
    </main>
  );
}
