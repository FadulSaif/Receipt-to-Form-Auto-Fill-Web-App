"use client";

import { useState, useEffect } from "react";
import { Check, AlertCircle } from "lucide-react";

// Convert date from DD-MM-YYYY (AI format) to YYYY-MM-DD (HTML input format)
function parseDate(dateStr) {
  if (!dateStr) return "";
  // Already in YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  // DD-MM-YYYY or DD/MM/YYYY
  const match = dateStr.match(/^(\d{2})[\-\/](\d{2})[\-\/](\d{4})$/);
  if (match) return `${match[3]}-${match[2]}-${match[1]}`;
  return dateStr;
}

export default function ReceiptForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    merchant_name: "",
    date: "",
    total_amount: "",
    currency: "",
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        merchant_name: initialData.merchant_name || "",
        date: parseDate(initialData.date),
        total_amount: initialData.total_amount || "",
        currency: initialData.currency || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.merchant_name.trim()) newErrors.merchant_name = "Merchant name is required";
    if (!formData.total_amount.toString().trim()) {
      newErrors.total_amount = "Total amount is required";
    } else if (isNaN(Number(formData.total_amount))) {
      newErrors.total_amount = "Must be a valid number";
    }
    if (!formData.currency.trim()) newErrors.currency = "Currency is required";
    if (!formData.date.trim()) newErrors.date = "Date is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-center space-x-2 mb-2">
        <Check className="text-emerald-500 w-5 h-5" />
        <h3 className="font-semibold text-slate-800 dark:text-slate-100">Review Extracted Data</h3>
      </div>
      
      <div className="space-y-4">
        {/* Merchant Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Merchant Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="merchant_name"
            value={formData.merchant_name}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 rounded-xl border ${errors.merchant_name ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500'} bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
            placeholder="e.g. Starbucks"
          />
          {errors.merchant_name && (
            <p className="mt-1.5 text-sm text-red-500 flex items-center"><AlertCircle size={14} className="mr-1" />{errors.merchant_name}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 rounded-xl border ${errors.date ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500'} bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
          />
          {errors.date && (
            <p className="mt-1.5 text-sm text-red-500 flex items-center"><AlertCircle size={14} className="mr-1" />{errors.date}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Total Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Total Amount <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="total_amount"
              value={formData.total_amount}
              onChange={handleChange}
              className={`w-full px-3.5 py-2.5 rounded-xl border ${errors.total_amount ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500'} bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
              placeholder="0.00"
            />
            {errors.total_amount && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center"><AlertCircle size={14} className="mr-1" />{errors.total_amount}</p>
            )}
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Currency <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className={`w-full px-3.5 py-2.5 rounded-xl border ${errors.currency ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500'} bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
              placeholder="USD, MYR, etc."
            />
            {errors.currency && (
              <p className="mt-1.5 text-sm text-red-500 flex items-center"><AlertCircle size={14} className="mr-1" />{errors.currency}</p>
            )}
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2.5 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm transition-colors"
        >
          Save Receipt
        </button>
      </div>
    </form>
  );
}
