import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Eyebrow, H2, H3, P, Small } from "@/components/shared/typography";
import { testimonials, testimonialSection } from "@/content/testimonials";

export function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-24">
      <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
        <Eyebrow>{testimonialSection.eyebrow}</Eyebrow>
        <H2 id="testimonials-title" className="mt-3">
          {testimonialSection.title}
        </H2>
        <P className="mt-4 text-muted-foreground">{testimonialSection.description}</P>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name} className="h-full border-border/70 bg-card/80">
            <CardContent className="flex h-full flex-col p-6">
              <Quote className="mb-5 size-5 text-primary/70" aria-hidden="true" />
              <P className="flex-1 text-sm leading-7 text-foreground/90">{testimonial.quote}</P>
              <div className="mt-7 flex items-center gap-3 border-t border-border/60 pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10">
                  <Small className="font-semibold text-primary">{testimonial.avatarInitials}</Small>
                </span>
                <div>
                  <H3 className="text-sm tracking-normal">{testimonial.name}</H3>
                  <Small>
                    {testimonial.role} · {testimonial.company}
                  </Small>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
