import type { Theme, ThemeId } from "./types";

/**
 * Editorial discovery ideas. They are guidelines, not fixed rules: a company
 * belongs when its filings support the criterion, each membership carries its
 * own sourced reason (see `themes` on each company), and a company may sit in
 * several ideas or none. Listed in display order.
 */
export const themes: Theme[] = [
  {
    id: "repeat-revenue",
    label: "Repeat revenue",
    name: "Companies that get paid again and again",
    question: "Which businesses get paid again and again, not just once?",
    description:
      "Customers keep paying on a schedule or keep coming back for something they need. These companies do it in different ways: a membership, a subscription, supplies for a machine a hospital already owns, rent and royalties from franchisees, or clients who stay for years.",
    criterion:
      "The company's filings describe a membership, subscription, long-term contract or consumable as a material source of revenue.",
    mechanismLabel: "How it repeats",
    example: {
      text: "84% of Intuitive Surgical's 2025 revenue came from instruments, service and leases rather than from selling its surgical robots.",
      ticker: "ISRG",
    },
  },
  {
    id: "behind-other-businesses",
    label: "Behind other businesses",
    name: "Companies that other businesses pay",
    question: "Which companies do other businesses quietly depend on?",
    description:
      "Their paying customers are mainly other organisations, not shoppers. You may rely on what they do every day, like a card payment or a paycheck, without ever paying them yourself.",
    criterion:
      "The company's filings show that most of its revenue comes from businesses or other organisations rather than from individual shoppers.",
    mechanismLabel: "Who pays",
    example: {
      text: "Visa earns its revenue mainly from banks, the ones that issue its cards and the ones that serve merchants, not from the shoppers who use the cards.",
      ticker: "V",
    },
    note: "Visa and Mastercard are paid by banks in similar ways, so they make a useful side-by-side comparison. ADP and Microsoft show two other kinds of business customer.",
  },
];

export function getTheme(id: string): Theme | undefined {
  return themes.find((t) => t.id === id);
}

export function isThemeId(id: string): id is ThemeId {
  return themes.some((t) => t.id === id);
}
