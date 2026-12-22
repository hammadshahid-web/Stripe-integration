import Link from "next/link";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  action,
  href,
}: {
  title: string;
  action?: string;
  href?: string;
}) {
  return (
    <div className="space-y-3 rounded-lg border border-dashed p-8 text-center">
      <p className="text-muted-foreground">{title}</p>
      {action && href ? (
        <Button nativeButton={false} render={<Link href={href} />}>
          {action}
        </Button>
      ) : null}
    </div>
  );
}
