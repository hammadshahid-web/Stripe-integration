import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Eyebrow, H2, H3, P, Small } from "@/components/shared/typography";
import { stepsSection } from "@/content/steps";

export function HowItWorksSection() {
  return (
    <SectionWrapper id="how-it-works" aria-labelledby="steps-title" className="scroll-mt-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <Eyebrow>{stepsSection.eyebrow}</Eyebrow>
        <H2 id="steps-title" className="mt-3">
          {stepsSection.title}
        </H2>
        <P className="mt-4 text-muted-foreground">{stepsSection.description}</P>
      </div>
      <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        <div
          className="absolute left-[16.66%] right-[16.66%] top-7 hidden border-t border-dashed border-border md:block"
          aria-hidden="true"
        />
        {stepsSection.steps.map((step) => (
          <article className="relative flex flex-col items-center text-center" key={step.number}>
            <div className="relative z-10 mb-5 grid size-14 place-items-center rounded-2xl border border-primary/25 bg-background text-primary shadow-[0_0_0_7px_var(--background)]">
              <Small className="font-mono font-semibold text-primary">{step.number}</Small>
            </div>
            <H3 className="text-lg tracking-tight">{step.title}</H3>
            <P className="mt-2 max-w-sm text-sm text-muted-foreground">{step.description}</P>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
