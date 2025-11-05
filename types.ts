export type Expense = {
  id: string;
  date: string; // ISO string
  amount: number;
  category: string;
  description?: string;
  method?: string;
};

export type Filters = {
  from?: string; // ISO
  to?: string; // ISO
  category?: string;
  query?: string;
};
