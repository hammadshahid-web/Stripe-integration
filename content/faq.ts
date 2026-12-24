import type { Faq } from "@/types";

export const faqSection = {
  eyebrow: "Marketplace help",
  title: "Good to know before you buy or sell.",
  description: "How product listings, checkout, refunds, and digital delivery work.",
};

export const faqs: Faq[] = [
  {
    question: "How do I receive a product?",
    answer:
      "After a successful Stripe payment, we email a secure, time-limited download link to the address used at checkout. The purchases dashboard can request a fresh link.",
  },
  {
    question: "How do refunds work?",
    answer:
      "Contact support with the order details. Refund requests are reviewed under the product listing and applicable law. A full refund revokes download access; a dispute can also pause access while it is reviewed.",
  },
  {
    question: "What license comes with a product?",
    answer:
      "Each seller sets the product license and usage rights in the listing. Review those terms before buying; a purchase does not transfer ownership of the seller's intellectual property.",
  },
  {
    question: "How can I sell a product?",
    answer:
      "Create a seller profile, complete Stripe Connect onboarding, upload the product and cover, and submit the listing for review. Approved listings appear in the public catalog.",
  },
  {
    question: "How are seller fees and payouts handled?",
    answer:
      "The marketplace calculates a platform fee for each sale and routes the seller amount through Stripe Connect. Sellers manage payout details in their Stripe Express dashboard.",
  },
  {
    question: "How is checkout secured?",
    answer:
      "Payments use Stripe-hosted Checkout. The marketplace confirms paid orders from signed Stripe webhooks before it creates and emails download access.",
  },
];
