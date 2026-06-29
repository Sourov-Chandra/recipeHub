'use client';
import { useState, useEffect } from 'react';
import { fetchAPI } from '@/lib/api';
import { FaCoins, FaCheckCircle, FaUser } from 'react-icons/fa';

export default function Transactions() {
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTransactions = async () => {
      setLoading(true);
      try {
        const data = await fetchAPI('/payments/transactions');
        setTxs(data.transactions || []);
      } catch (err) {
        console.error("Error loading transactions:", err);
      } finally {
        setLoading(false);
      }
    };
    loadTransactions();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Loading transaction records...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">Transaction Logs</h2>
        <p className="text-muted-foreground text-xs mt-1">Review all Stripe payments completed on the platform (premium purchases and recipe unlocks).</p>
      </div>

      {txs.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-2xl flex flex-col justify-center items-center">
          <span className="text-4xl mb-4">💳</span>
          <h3 className="text-base font-bold text-foreground mb-1">No transactions recorded</h3>
          <p className="text-muted-foreground text-xs max-w-xs">
            No payments have been processed on the platform yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
          <table className="min-w-full divide-y divide-border bg-card text-left text-sm">
            <thead className="bg-secondary/40 text-xs font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {txs.map((tx) => (
                <tr key={tx._id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <FaUser className="text-primary h-3.5 w-3.5" />
                      <span>{tx.userEmail}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">User ID: {tx.userId}</div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {tx.recipeId ? (
                      <span className="text-xs font-medium border border-border bg-secondary px-2 py-0.5 rounded-md text-foreground">
                        Recipe Unlock
                      </span>
                    ) : (
                      <span className="text-xs font-medium border border-yellow-500/20 bg-yellow-500/5 px-2 py-0.5 rounded-md text-yellow-600 dark:text-yellow-400">
                        Premium Upgrade
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-foreground font-black">${tx.amount?.toFixed(2)}</td>
                  <td className="px-6 py-4 text-xs font-mono text-muted-foreground truncate max-w-[120px]" title={tx.transactionId}>
                    {tx.transactionId}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">
                    {tx.paidAt ? new Date(tx.paidAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-transparent rounded-lg px-2 py-0.5">
                      <FaCheckCircle className="h-3 w-3" />
                      <span>{tx.paymentStatus}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
