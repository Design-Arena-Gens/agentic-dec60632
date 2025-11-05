"use client";

import { useRef, useState } from "react";
import type { Expense } from "@/types";
import { exportExpenses, importExpenses } from "@/lib/storage";

export function ImportExport({ expenses, onImport }: { expenses: Expense[]; onImport: (items: Expense[]) => void; }) {
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  function handleExport() {
    const json = exportExpenses(expenses);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(file: File) {
    setError(null);
    file.text().then((text) => {
      try {
        const parsed = importExpenses(text);
        onImport(parsed);
      } catch (e: any) {
        setError(e?.message || "Failed to import file");
      }
    }).catch(() => setError("Failed to read file"));
  }

  return (
    <div className="card p-4 md:p-6 flex items-center justify-between">
      <div>
        <div className="font-medium">Backup & Import</div>
        <div className="text-sm text-gray-500">Export your data to JSON or import from a file.</div>
        {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
      </div>
      <div className="flex gap-3">
        <button className="btn-secondary" onClick={handleExport}>Export JSON</button>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleImportFile(file);
          if (fileRef.current) fileRef.current.value = "";
        }} />
        <button className="btn" onClick={() => fileRef.current?.click()}>Import JSON</button>
      </div>
    </div>
  );
}
