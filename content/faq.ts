import type { Faq } from "@/types";

export const faqSection = {
  eyebrow: "Good to know",
  title: "A few things you might be wondering.",
  description: "The details before you choose your plan.",
};

export const faqs: Faq[] = [
  {
    question: "How do I receive LaunchKit?",
    answer:
      "After checkout, we send a download link to the email address used for your purchase. Your files are digital, so there is nothing to wait for in the post.",
  },
  {
    question: "What if it is not the right fit?",
    answer:
      "You can request a refund within 14 days of purchase. Contact support with your order email and we will help you through the process.",
  },
  {
    question: "What does the license let me do?",
    answer:
      "The Basic license covers one personal project. Pro covers one commercial project, and Bundle lets you use LaunchKit across multiple commercial projects. You may not resell or redistribute the starter kit itself.",
  },
  {
    question: "Are updates included?",
    answer:
      "Yes. Your purchase includes lifetime updates to the kit. Updates are delivered digitally as they are released.",
  },
  {
    question: "What support is included?",
    answer:
      "Every plan includes product documentation. Pro and Bundle include priority email support for setup and product questions.",
  },
  {
    question: "What is the tech stack?",
    answer:
      "LaunchKit pairs Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui in the frontend with a NestJS backend. The kit includes a Stripe checkout integration foundation.",
  },
];
