export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  currency: "IRT";
  type: TransactionType;
  categoryId: string | null;
  description: string;
  tags: string[];

  // date selected by the user
  date: string;

  // When did the user add this record?
  createdAt: string;
  updatedAt: string;
}
