import type { Testimonial } from "@/types";

export const testimonialSection = {
  eyebrow: "Built for people who ship",
  title: "A shorter path from idea to launch.",
  description: "A few notes from builders who have put LaunchKit to work.",
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I used to lose the first week of every project to setup. LaunchKit gave me a clear base and let me spend that time on the product.",
    name: "Maya Chen",
    role: "Independent founder",
    company: "Northstar Studio",
    avatarInitials: "MC",
  },
  {
    quote:
      "The frontend and API feel like they were designed together. I could follow the structure quickly and start shaping it around our needs.",
    name: "Jordan Ellis",
    role: "Product engineer",
    company: "Fieldnote",
    avatarInitials: "JE",
  },
  {
    quote:
      "Having billing, the dashboard foundation, and deployment notes in one kit made the first release feel much less daunting.",
    name: "Sam Rivera",
    role: "Builder",
    company: "Goodform Labs",
    avatarInitials: "SR",
  },
];
