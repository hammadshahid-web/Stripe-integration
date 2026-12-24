import { Container } from "@/components/shared/container";
import { H1, H2, P } from "@/components/shared/typography";
import { legalTemplateBanner, type LegalSection } from "@/content/legal";

export function LegalPage({
  title,
  description,
  sections,
}: {
  title: string;
  description: string;
  sections: LegalSection[];
}) {
  return (
    <main id="main-content" className="py-12 sm:py-16">
      <Container className="max-w-3xl space-y-8">
        <header className="space-y-3">
          <H1>{title}</H1>
          <P className="text-muted-foreground">{description}</P>
        </header>
        <div
          role="note"
          className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-4 text-sm font-medium text-amber-900 dark:text-amber-200"
        >
          {legalTemplateBanner}
        </div>
        <article className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <H2 className="text-2xl">{section.heading}</H2>
              {section.paragraphs.map((paragraph) => (
                <P className="text-muted-foreground" key={paragraph}>
                  {paragraph}
                </P>
              ))}
            </section>
          ))}
        </article>
      </Container>
    </main>
  );
}
