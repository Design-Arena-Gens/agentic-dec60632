import { formatCurrency } from "@/utils/format";
import type { Expense } from "@/types";

function sum(expenses: Expense[]) {
  return expenses.reduce((acc, e) => acc + e.amount, 0);
}

export function SummaryCards({ expenses }: { expenses: Expense[] }) {
  const total = sum(expenses);
  const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "?";

  const last30 = expenses.filter((e) => Date.now() - new Date(e.date).getTime() <= 1000 * 60 * 60 * 24 * 30);
  const monthly = sum(last30);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card p-6">
        <div className="text-sm text-gray-500">Total spent</div>
        <div className="mt-2 text-2xl font-semibold">{formatCurrency(total)}</div>
      </div>
      <div className="card p-6">
        <div className="text-sm text-gray-500">Last 30 days</div>
        <div className="mt-2 text-2xl font-semibold">{formatCurrency(monthly)}</div>
      </div>
      <div className="card p-6">
        <div className="text-sm text-gray-500">Top category</div>
        <div className="mt-2 text-2xl font-semibold">{topCategory}</div>
      </div>
    </div>
  );
}
