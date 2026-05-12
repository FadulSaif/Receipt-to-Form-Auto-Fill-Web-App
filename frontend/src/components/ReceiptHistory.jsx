import { Receipt, Calendar, CreditCard } from "lucide-react";

export default function ReceiptHistory({ receipts }) {
  if (!receipts || receipts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-800/30">
        <Receipt className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
        <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200">No receipts yet</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mt-1">
          Upload and extract a receipt above to see it appear in your history here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-slate-200 dark:border-slate-700 rounded-2xl bg-white dark:bg-slate-800 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
          <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-6 py-4">Merchant Name</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Total Amount</th>
              <th className="px-6 py-4 text-right">Added On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
            {receipts.map((receipt) => (
              <tr key={receipt.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                  {receipt.merchant_name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap flex items-center">
                  <Calendar size={14} className="mr-2 text-slate-400" />
                  {receipt.receipt_date ? new Date(receipt.receipt_date).toLocaleDateString() : <span className="text-slate-400 italic">Unknown</span>}
                </td>
                <td className="px-6 py-4 font-medium">
                  <span className="inline-flex items-center space-x-1">
                    <span className="text-xs text-slate-400">{receipt.currency}</span>
                    <span>{receipt.total_amount.toFixed(2)}</span>
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-xs text-slate-400">
                  {new Date(receipt.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
