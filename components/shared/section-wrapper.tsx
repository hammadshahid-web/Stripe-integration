import type { HTMLAttributes } from "react";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  containerClassName?: string;
}

export function SectionWrapper({
  className,
  containerClassName,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section className={cn("py-20 md:py-28", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
