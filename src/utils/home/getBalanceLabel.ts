export type BalanceLabel = "good" | "medium" | "bad";

export const BALANCE_BADGE: Record<
  BalanceLabel,
  { bg: string; text: string; key: string }
> = {
  good: {
    bg: "bg-labelBgSuccess",
    text: "text-buttonBgGreen",
    key: "home.balanceGood",
  },
  medium: {
    bg: "bg-iconBoxBg",
    text: "text-textAccent",
    key: "home.balanceMedium",
  },
  bad: {
    bg: "bg-buttonBgRedLight",
    text: "text-textError",
    key: "home.balanceBad",
  },
};

export const getBalanceLabel = (average: number | null): BalanceLabel | null => {
  if (average == null) return null;
  if (average >= 4) return "good";
  if (average >= 2.5) return "medium";
  return "bad";
};
