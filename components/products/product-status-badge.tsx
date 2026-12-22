import { Badge } from "@/components/ui/badge";
import { productCopy } from "@/content/products";
import type { ProductStatus } from "@/services/products.service";

const variants: Record<ProductStatus, "default" | "secondary" | "destructive" | "outline"> = {
  DRAFT: "secondary",
  PENDING_REVIEW: "outline",
  PUBLISHED: "default",
  REJECTED: "destructive",
  ARCHIVED: "secondary",
};

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  return <Badge variant={variants[status]}>{productCopy.statuses[status]}</Badge>;
}
