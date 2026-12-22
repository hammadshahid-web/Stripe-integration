import { createElement, type ComponentPropsWithoutRef, type ElementType } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

type PolymorphicProps<T extends ElementType> = {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

const h1Styles = cva(
  "text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl md:text-6xl",
);
const h2Styles = cva(
  "text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl md:text-5xl",
);
const h3Styles = cva("text-balance text-2xl font-semibold tracking-[-0.03em] sm:text-3xl");
const leadStyles = cva("text-pretty text-lg leading-8 text-muted-foreground md:text-xl");
const paragraphStyles = cva("text-pretty leading-7");
const mutedStyles = cva("text-pretty text-sm leading-6 text-muted-foreground");
const smallStyles = cva("text-pretty text-xs leading-5 text-muted-foreground");
const eyebrowStyles = cva("text-xs font-semibold tracking-[0.16em] text-primary uppercase");

function renderTypography<T extends ElementType, D extends ElementType>(
  tag: D,
  styles: () => string,
  { as, className, ...props }: PolymorphicProps<T>,
) {
  return createElement(as ?? tag, {
    ...props,
    className: cn(styles(), className),
  });
}

export function H1<T extends ElementType = "h1">(props: PolymorphicProps<T>) {
  return renderTypography("h1", h1Styles, props);
}

export function H2<T extends ElementType = "h2">(props: PolymorphicProps<T>) {
  return renderTypography("h2", h2Styles, props);
}

export function H3<T extends ElementType = "h3">(props: PolymorphicProps<T>) {
  return renderTypography("h3", h3Styles, props);
}

export function Lead<T extends ElementType = "p">(props: PolymorphicProps<T>) {
  return renderTypography("p", leadStyles, props);
}

export function P<T extends ElementType = "p">(props: PolymorphicProps<T>) {
  return renderTypography("p", paragraphStyles, props);
}

export function Muted<T extends ElementType = "p">(props: PolymorphicProps<T>) {
  return renderTypography("p", mutedStyles, props);
}

export function Small<T extends ElementType = "small">(props: PolymorphicProps<T>) {
  return renderTypography("small", smallStyles, props);
}

export function Eyebrow<T extends ElementType = "p">(props: PolymorphicProps<T>) {
  return renderTypography("p", eyebrowStyles, props);
}
