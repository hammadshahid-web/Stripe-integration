import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Eyebrow, H2, P } from "@/components/shared/typography";
import { finalCta } from "@/content/cta";

export function CtaSection() {
  return (
    <SectionWrapper
      id="get-started"
      aria-labelledby="cta-title"
      className="scroll-mt-24 pt-0 pb-20 md:pb-28"
    >
      <div className="relative isolate overflow-hidden rounded-3xl border border-primary/20 bg-card px-6 py-12 text-center shadow-xl shadow-primary/5 sm:px-12 sm:py-16">
        <div className="absolute inset-0 -z-10 bg-radial-glow opacity-80" aria-hidden="true" />
        <div className="mx-auto max-w-2xl">
          <Eyebrow>{finalCta.eyebrow}</Eyebrow>
          <H2 id="cta-title" className="mt-3">
            {finalCta.title}
          </H2>
          <P className="mt-4 text-muted-foreground">{finalCta.description}</P>
          <Button
            size="lg"
            className="mt-8 h-11 px-5"
            nativeButton={false}
            render={<Link href={finalCta.buttonHref} />}
          >
            {finalCta.buttonLabel}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
