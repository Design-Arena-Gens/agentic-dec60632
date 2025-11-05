"use client";

import type { Expense, Filters } from "@/types";
import { formatCurrency, formatDate } from "@/utils/format";
import { useMemo } from "react";

function applyFilters(expenses: Expense[], filters: Filters) {
  return expenses.filter((e) => {
    if (filters.from && new Date(e.date) < new Date(filters.from)) return false;
    if (filters.to && new Date(e.date) > new Date(filters.to)) return false;
    if (filters.category && e.category !== filters.category) return false;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      if (!(`${e.description ?? ""} ${e.method ?? ""}`.toLowerCase().includes(q))) return false;
    }
    return true;
  });
}

export function ExpenseTable({ expenses, filters, onDelete }: { expenses: Expense[]; filters: Filters; onDelete: (id: string) => void; }) {
  const filtered = useMemo(() => applyFilters(expenses, filters).sort((a, b) => +new Date(b.date) - +new Date(a.date)), [expenses, filters]);
  const total = filtered.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="card p-4 md:p-6 overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-2 pr-4">Date</th>
            <th className="py-2 pr-4">Description</th>
            <th className="py-2 pr-4">Category</th>
            <th className="py-2 pr-4">Method</th>
            <th className="py-2 pr-4 text-right">Amount</th>
            <th className="py-2 pr-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((e) => (
            <tr key={e.id} className="border-t">
              <td className="py-2 pr-4 whitespace-nowrap">{formatDate(e.date)}</td>
              <td className="py-2 pr-4">{e.description ?? "?"}</td>
              <td className="py-2 pr-4">{e.category}</td>
              <td className="py-2 pr-4">{e.method ?? "?"}</td>
              <td className="py-2 pr-4 text-right font-medium">{formatCurrency(e.amount)}</td>
              <td className="py-2 pr-2 text-right">
                <button onClick={() => onDelete(e.id)} className="text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t">
            <td className="py-2 pr-4" colSpan={4}>Total</td>
            <td className="py-2 pr-4 text-right font-semibold">{formatCurrency(total)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
