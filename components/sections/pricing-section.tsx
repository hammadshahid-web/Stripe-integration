import { Check, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BuyButton } from "@/components/shared/buy-button";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Eyebrow, H2, H3, P, Small } from "@/components/shared/typography";
import { plans, pricingSection } from "@/content/pricing";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function PricingSection() {
  return (
    <SectionWrapper
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-24 border-y border-border/60 bg-card/30"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
        <Eyebrow>{pricingSection.eyebrow}</Eyebrow>
        <H2 id="pricing-title" className="mt-3">
          {pricingSection.title}
        </H2>
        <P className="mt-4 text-muted-foreground">{pricingSection.description}</P>
      </div>
      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={
              plan.highlighted
                ? "relative border-primary/60 bg-card shadow-xl shadow-primary/8 ring-1 ring-primary/20 lg:-my-3"
                : "border-border/70 bg-card/80"
            }
          >
            <CardHeader className="px-6 pt-6">
              <div className="flex min-h-6 items-center justify-between gap-3">
                <H3 className="text-lg tracking-tight">{plan.name}</H3>
                {plan.highlighted ? <Badge>{pricingSection.popularLabel}</Badge> : null}
              </div>
              <P className="min-h-14 text-sm text-muted-foreground">{plan.description}</P>
              <div className="flex items-baseline gap-1 pt-1">
                <P className="text-4xl font-semibold tracking-[-0.04em]">
                  {usd.format(plan.price)}
                </P>
                <Small>{pricingSection.priceSuffix}</Small>
              </div>
              <Small>{pricingSection.priceNote}</Small>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col px-6 pb-6">
              <div className="mb-6 border-t border-border/70" />
              <ul className="mb-8 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <P className="text-sm">{feature}</P>
                  </li>
                ))}
              </ul>
              <BuyButton
                planId={plan.id}
                label={plan.cta}
                variant={plan.highlighted ? "default" : "outline"}
              />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-300">
          <ShieldCheck className="size-4" aria-hidden="true" />
          <Small className="text-current">{pricingSection.reassurance}</Small>
        </div>
        <span className="hidden text-muted-foreground/50 sm:inline" aria-hidden="true">
          ·
        </span>
        <Small>{pricingSection.billingNote}</Small>
      </div>
    </SectionWrapper>
  );
}
