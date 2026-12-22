import Link from "next/link";
import {
  ArrowDownRight,
  Check,
  CircleCheck,
  Code2,
  CreditCard,
  LayoutDashboard,
} from "lucide-react";
import { heroContent } from "@/content/hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { H1, H3, Lead, P, Small } from "@/components/shared/typography";

export function HeroSection() {
  const preview = heroContent.preview;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-radial-glow pb-20 pt-16 sm:pb-24 sm:pt-20 md:pb-28 md:pt-24"
    >
      <Container className="relative grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
          <Badge
            variant="outline"
            className="mb-6 h-auto gap-2 rounded-full border-primary/25 bg-primary/5 px-3 py-1.5 text-primary"
          >
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <Small className="text-current">{heroContent.eyebrow}</Small>
          </Badge>
          <H1 id="hero-title" className="max-w-3xl text-gradient">
            {heroContent.title}
          </H1>
          <Lead className="mt-6 max-w-xl">{heroContent.description}</Lead>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start">
            <Button
              size="lg"
              className="h-11 px-5"
              nativeButton={false}
              render={<Link href={heroContent.primaryCtaHref} />}
            >
              {heroContent.primaryCtaLabel}
              <ArrowDownRight aria-hidden="true" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5"
              nativeButton={false}
              render={<Link href={heroContent.secondaryCtaHref} />}
            >
              {heroContent.secondaryCtaLabel}
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start">
            {heroContent.trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CircleCheck className="size-4 text-primary" aria-hidden="true" />
                <Small>{point}</Small>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative mx-auto w-full max-w-xl lg:mx-0 lg:ml-auto"
          role="img"
          aria-label={preview.accessibilityDescription}
        >
          <div
            className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/95 shadow-2xl shadow-black/20 ring-1 ring-white/5">
            <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-rose-400/80" />
                <span className="size-2.5 rounded-full bg-amber-300/80" />
                <span className="size-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <Small className="font-mono">{preview.filename}</Small>
              <Code2 className="size-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-[1.05fr_0.95fr] sm:p-5">
              <div className="rounded-xl border border-border/70 bg-background/70 p-4">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <H3 className="text-base tracking-tight">{preview.title}</H3>
                    <Small>{preview.subtitle}</Small>
                  </div>
                  <Badge
                    variant="outline"
                    className="gap-1.5 border-emerald-500/20 bg-emerald-500/5 px-2 text-emerald-600 dark:text-emerald-300"
                  >
                    <Check aria-hidden="true" />
                    {preview.status}
                  </Badge>
                </div>
                <div className="rounded-lg border border-border/60 bg-card p-3">
                  <Small>{preview.metricLabel}</Small>
                  <P className="mt-1 text-2xl font-semibold tracking-tight">
                    {preview.metricValue}
                  </P>
                  <div className="mt-3 flex h-14 items-end gap-1.5" aria-hidden="true">
                    {[35, 51, 43, 66, 56, 76, 62, 92, 73, 100, 82, 96].map((height, index) => (
                      <span
                        key={`${height}-${index}`}
                        className="flex-1 rounded-t-sm bg-linear-to-t from-indigo-500/40 to-violet-400"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2">
                  <LayoutDashboard className="size-4 text-primary" aria-hidden="true" />
                  <Small className="text-foreground">{preview.title}</Small>
                  <span className="ml-auto size-1.5 rounded-full bg-primary" aria-hidden="true" />
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-border/70 bg-[#10111a] p-3.5 dark:bg-[#10111a]">
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <Small className="font-mono text-slate-400">{preview.filename}</Small>
                  <CreditCard className="size-3.5 text-violet-300" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 overflow-hidden">
                  {preview.codeLines.map((line, index) => (
                    <div className="flex gap-3" key={`${index}-${line}`}>
                      <Small className="w-3 shrink-0 text-right font-mono text-slate-600">
                        {index + 1}
                      </Small>
                      <Small className="truncate font-mono text-[10px] leading-5 text-slate-300">
                        {line || " "}
                      </Small>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-lg border border-violet-300/10 bg-violet-400/5 p-3">
                  <div className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <Small className="text-slate-300">{preview.status}</Small>
                  </div>
                  <div className="mt-3 h-1.5 rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-linear-to-r from-indigo-500 to-violet-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-xl sm:flex lg:-left-8"
          >
            <span className="grid size-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Check className="size-4" aria-hidden="true" />
            </span>
            <div>
              <P className="text-sm font-medium">{heroContent.trustPoints[0]}</P>
              <Small>{heroContent.trustPoints[2]}</Small>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
