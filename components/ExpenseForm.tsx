"use client";

import { useState } from "react";
import type { Expense } from "@/types";

const defaultCategories = [
  "Groceries",
  "Dining",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Travel",
  "Other",
];

export function ExpenseForm({ onAdd }: { onAdd: (e: Expense) => void }) {
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState<string>("");
  const [category, setCategory] = useState<string>(defaultCategories[0]);
  const [description, setDescription] = useState<string>("");
  const [method, setMethod] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = Number(amount);
    if (!isFinite(value) || value <= 0) return;

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      date: new Date(date).toISOString(),
      amount: value,
      category,
      description: description || undefined,
      method: method || undefined,
    };
    onAdd(newExpense);
    setAmount("");
    setDescription("");
    setMethod("");
  }

  return (
    <form onSubmit={handleSubmit} className="card p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium mb-1">Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" required />
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium mb-1">Amount</label>
          <input type="number" step="0.01" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} className="input" placeholder="0.00" required />
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium mb-1">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
            {defaultCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} className="input" placeholder="Optional" />
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium mb-1">Method</label>
          <input value={method} onChange={(e) => setMethod(e.target.value)} className="input" placeholder="Card/Cash/etc" />
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <button type="submit" className="btn">Add Expense</button>
      </div>
    </form>
  );
}
