import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Eyebrow, H2, H3, Muted, P } from "@/components/shared/typography";
import { faqSection, faqs } from "@/content/faq";

export function FaqSection() {
  return (
    <SectionWrapper
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-24 border-y border-border/60 bg-card/30"
      containerClassName="grid gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-16"
    >
      <div>
        <Eyebrow>{faqSection.eyebrow}</Eyebrow>
        <H2 id="faq-title" className="mt-3">
          {faqSection.title}
        </H2>
        <P className="mt-4 text-muted-foreground">{faqSection.description}</P>
      </div>
      <Accordion className="w-full" defaultValue={["faq-0"]} multiple={false}>
        {faqs.map((faq, index) => (
          <AccordionItem
            className="border-b border-border/70 py-2"
            key={faq.question}
            value={`faq-${index}`}
          >
            <AccordionTrigger className="py-4 hover:no-underline">
              <H3 as="span" className="text-base tracking-normal">
                {faq.question}
              </H3>
            </AccordionTrigger>
            <AccordionContent>
              <Muted className="max-w-2xl pb-3">{faq.answer}</Muted>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionWrapper>
  );
}
