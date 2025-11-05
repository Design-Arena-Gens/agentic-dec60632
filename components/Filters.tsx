"use client";

import { useMemo } from "react";
import type { Filters, Expense } from "@/types";

export function Filters({ filters, setFilters, expenses }: { filters: Filters; setFilters: (p: Filters) => void; expenses: Expense[]; }) {
  const categories = useMemo(() => Array.from(new Set(expenses.map(e => e.category))).sort(), [expenses]);

  return (
    <div className="card p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">From</label>
          <input type="date" value={filters.from?.slice(0,10) || ""} onChange={(e) => setFilters({ ...filters, from: e.target.value ? new Date(e.target.value).toISOString() : undefined })} className="input" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">To</label>
          <input type="date" value={filters.to?.slice(0,10) || ""} onChange={(e) => setFilters({ ...filters, to: e.target.value ? new Date(e.target.value).toISOString() : undefined })} className="input" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select value={filters.category || ""} onChange={(e) => setFilters({ ...filters, category: e.target.value || undefined })} className="input">
            <option value="">All</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Search</label>
          <input value={filters.query || ""} onChange={(e) => setFilters({ ...filters, query: e.target.value || undefined })} className="input" placeholder="Description or method" />
        </div>
      </div>
    </div>
  );
}
