"use client";

import { useMemo } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import type { Expense } from "@/types";
import { formatCurrency } from "@/utils/format";

ChartJS.register(ArcElement, Tooltip, Legend);

export function CategoryChart({ expenses }: { expenses: Expense[] }) {
  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of expenses) {
      map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [expenses]);

  const data = {
    labels: byCategory.map(([c]) => c),
    datasets: [
      {
        data: byCategory.map(([, v]) => Number(v.toFixed(2))),
        backgroundColor: [
          "#0ea5e9",
          "#22c55e",
          "#f97316",
          "#a78bfa",
          "#ef4444",
          "#14b8a6",
          "#f59e0b",
          "#64748b",
          "#84cc16",
          "#10b981",
        ],
        borderWidth: 1,
      },
    ],
  };

  const total = byCategory.reduce((acc, [, v]) => acc + v, 0);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">Spending by Category</h3>
        <div className="text-sm text-gray-500">Total {formatCurrency(total)}</div>
      </div>
      {byCategory.length === 0 ? (
        <div className="text-sm text-gray-500">No data yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <Doughnut data={data} />
          <div>
            <ul className="space-y-2">
              {byCategory.map(([c, v]) => (
                <li key={c} className="flex justify-between text-sm">
                  <span className="text-gray-600">{c}</span>
                  <span className="font-medium">{formatCurrency(v)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
