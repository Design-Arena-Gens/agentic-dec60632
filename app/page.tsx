"use client";

import { useEffect, useMemo, useState } from "react";
import type { Expense, Filters } from "@/types";
import { loadExpenses, saveExpenses } from "@/lib/storage";
import { ExpenseForm } from "@/components/ExpenseForm";
import { Filters as FiltersBar } from "@/components/Filters";
import { SummaryCards } from "@/components/SummaryCards";
import { CategoryChart } from "@/components/CategoryChart";
import { ExpenseTable } from "@/components/ExpenseTable";
import { ImportExport } from "@/components/ImportExport";

export default function Page() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<Filters>({});

  useEffect(() => {
    setExpenses(loadExpenses());
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  function handleAdd(expense: Expense) {
    setExpenses((prev) => [...prev, expense]);
  }

  function handleDelete(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function handleImport(items: Expense[]) {
    setExpenses(items);
  }

  const hasData = useMemo(() => expenses.length > 0, [expenses]);

  return (
    <main className="space-y-6">
      <ExpenseForm onAdd={handleAdd} />

      <SummaryCards expenses={expenses} />

      <FiltersBar filters={filters} setFilters={setFilters} expenses={expenses} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <ExpenseTable expenses={expenses} filters={filters} onDelete={handleDelete} />
        </div>
        <div className="md:col-span-1">
          <CategoryChart expenses={expenses} />
        </div>
      </div>

      <ImportExport expenses={expenses} onImport={handleImport} />

      {!hasData && (
        <div className="text-sm text-gray-500">
          Start by adding an expense above. Your data is stored locally in your browser.
        </div>
      )}
    </main>
  );
}
