export const formatStatus = (status: string) => status.toUpperCase();

export const listTransactions = (transactions: Array<{ id: string; status: string }>) => ({
  items: transactions,
  total: transactions.length,
});

export const getStatusSummary = (transactions: Array<{ id: string; status: string }>) => {
  const summary = {
    pending: 0,
    approved: 0,
    rejected: 0,
  };

  for (const transaction of transactions) {
    const status = transaction.status.toLowerCase();

    if (status in summary) {
      summary[status as keyof typeof summary] += 1;
    }
  }

  return summary;
};
