import type { ReactNode } from "react";

import { CategoryProvider } from "@/features/categories/categoryContext";
import { TransactionProvider } from "@/features/transactions/transactionContext";
import { ThemeProvider } from "./contexts/ThemeContext";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <TransactionProvider>
        <CategoryProvider>{children}</CategoryProvider>
      </TransactionProvider>
    </ThemeProvider>
  );
}
