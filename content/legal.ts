export type LegalSection = { heading: string; paragraphs: string[] };
export const legalTemplateBanner = "Template text. Have a qualified lawyer review before launch.";
export const legalLoadingCopy = "Loading legal page";
export const legalPages: Record<
  string,
  { title: string; description: string; sections: LegalSection[] }
> = {
  terms: {
    title: "Terms of service",
    description: "Draft terms for buyers and sellers using the LaunchKit marketplace.",
    sections: [
      {
        heading: "Using the marketplace",
        paragraphs: [
          "These draft terms describe access to the marketplace and its digital products. Replace this template with terms reviewed for your operating countries before launch.",
          "You must provide accurate account and checkout information and use the marketplace lawfully.",
        ],
      },
      {
        heading: "Digital product licenses",
        paragraphs: [
          "Each seller is responsible for stating the license and permitted use for their product. A purchase grants only the rights described on that product page; it does not transfer ownership of the underlying intellectual property.",
          "Unless the listing says otherwise, buyers may not resell, redistribute, or sublicense the product files.",
        ],
      },
      {
        heading: "Payments and refunds",
        paragraphs: [
          "Payments are processed by Stripe. The marketplace may collect a platform fee from each transaction and route the remaining proceeds to the seller's connected account.",
          "Refunds, chargebacks, and disputes are handled according to the listing, the seller agreement, applicable law, and the payment provider's rules. A refund or dispute can revoke access to a download.",
        ],
      },
      {
        heading: "Prohibited content and termination",
        paragraphs: [
          "Sellers may not list illegal, infringing, deceptive, harmful, or otherwise prohibited content. We may suspend listings or accounts to protect users, comply with law, or respond to risk.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy notice",
    description: "Draft information about marketplace account, order, and payment data.",
    sections: [
      {
        heading: "Information we use",
        paragraphs: [
          "The marketplace stores account details, seller profiles, product listings, purchase and refund records, abuse reports, audit records, and technical information needed to operate and secure the service. We use Clerk for sign-in, Stripe for payments and connected seller accounts, SeaweedFS-compatible object storage for product files, and an email provider for transactional messages.",
          "Payment card details are handled by Stripe. Clerk provides identity and session services. The email provider delivers purchase and account messages.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "Information is used to authenticate users, operate listings and orders, deliver digital products, prevent abuse, process refunds, and meet legal obligations.",
          "Order and payment records may be retained for accounting, dispute handling, and compliance. Download links are time-limited and are not returned by the public checkout status endpoint.",
        ],
      },
      {
        heading: "Sharing and choices",
        paragraphs: [
          "Information may be shared with Stripe, Clerk, the email provider, storage infrastructure, and service providers that help operate the marketplace. Sellers receive limited order information needed to fulfill purchases.",
          "You can request a JSON export or account deletion from Dashboard → Account. Deletion is delayed while a payout is pending or a dispute is open. Financial order records are retained where required, with buyer identity fields anonymized; published seller listings are archived. This application does not currently use analytics or non-essential tracking cookies. It stores your theme preference in your browser. Add a consent choice before enabling analytics or other non-essential tracking.",
        ],
      },
    ],
  },
  "refund-policy": {
    title: "Refund policy",
    description: "Draft guidance for refund requests on marketplace downloads.",
    sections: [
      {
        heading: "Requesting a refund",
        paragraphs: [
          "Contact support with the purchase email, product, and order details. Each request is reviewed under applicable law and the product listing terms.",
          "Digital products may have been accessed immediately after payment. This can affect statutory cancellation rights depending on your location and consent at checkout.",
        ],
      },
      {
        heading: "Payment reversals and access",
        paragraphs: [
          "Approved refunds are returned through Stripe. A full refund revokes download access; partial refunds and payment disputes may also temporarily block downloads while reviewed.",
          "A refund can reverse the seller's transfer and return the platform fee proportionally. Bank posting times depend on the payment method and issuer.",
        ],
      },
      {
        heading: "Chargebacks",
        paragraphs: [
          "Please contact support before disputing a charge where possible. Disputes may suspend download access while Stripe and the relevant payment networks review the case.",
        ],
      },
    ],
  },
  "seller-agreement": {
    title: "Seller agreement",
    description: "Draft seller terms for listing and selling digital products.",
    sections: [
      {
        heading: "Seller obligations",
        paragraphs: [
          "You must own or have permission to sell each product, provide accurate descriptions, maintain a usable digital file, and respond to customer and dispute requests.",
          "You may not list unlawful, infringing, fraudulent, malicious, or prohibited products. You are responsible for product quality, licensing, and lawful marketing.",
        ],
      },
      {
        heading: "Fees and payouts",
        paragraphs: [
          "The platform fee is calculated using the fee settings shown for the marketplace. Stripe processes destination charges and payouts to your connected account, subject to account verification, reserves, refunds, disputes, and Stripe's terms.",
          "Payout timing, bank availability, and account requirements are managed through Stripe's connected account experience. Stripe processing fees and loss allocation depend on the platform configuration and applicable Stripe agreement.",
        ],
      },
      {
        heading: "Refunds, disputes, and data",
        paragraphs: [
          "A refund can reverse the transfer to your connected account and refund the associated application fee proportionally. You must cooperate with dispute evidence requests.",
          "Buyer information may be shared only as needed to fulfill orders and provide support. Handle it securely and do not use it for unrelated marketing without a lawful basis.",
        ],
      },
      {
        heading: "Taxes and compliance",
        paragraphs: [
          "You remain responsible for determining and meeting your tax, licensing, consumer protection, and business obligations. Have this agreement reviewed for each country in which the marketplace operates.",
        ],
      },
    ],
  },
};
