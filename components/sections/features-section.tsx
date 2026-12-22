import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Eyebrow, H2, H3, P } from "@/components/shared/typography";
import { features, featureSection } from "@/content/features";

export function FeaturesSection() {
  return (
    <SectionWrapper
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-24 border-y border-border/60 bg-card/30"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
        <Eyebrow>{featureSection.eyebrow}</Eyebrow>
        <H2 id="features-title" className="mt-3">
          {featureSection.title}
        </H2>
        <P className="mt-4 text-muted-foreground">{featureSection.description}</P>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.title}
              className="group border-border/70 bg-card/80 transition-colors duration-200 hover:border-primary/40 hover:bg-card"
            >
              <CardHeader className="px-6 pt-6">
                <span className="mb-4 grid size-11 place-items-center rounded-xl border border-primary/15 bg-primary/8 text-primary transition-colors group-hover:bg-primary/12">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <H3 className="text-lg tracking-tight">{feature.title}</H3>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <P className="text-sm text-muted-foreground">{feature.description}</P>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
