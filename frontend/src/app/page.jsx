"use client";

import { useState, useEffect } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import ReceiptUploader from "@/components/ReceiptUploader";
import ReceiptForm from "@/components/ReceiptForm";
import ReceiptHistory from "@/components/ReceiptHistory";
import LoadingState from "@/components/LoadingState";
import { extractReceipt, saveReceipt, getReceipts } from "@/lib/api";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [receipts, setReceipts] = useState([]);
  
  // App States
  const [isExtracting, setIsExtracting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isFetchingHistory, setIsFetchingHistory] = useState(true);

  // Load history on mount
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setIsFetchingHistory(true);
    try {
      const data = await getReceipts();
      setReceipts(data);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    } finally {
      setIsFetchingHistory(false);
    }
  };

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setExtractedData(null);
    setError(null);
    setSuccess(null);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setExtractedData(null);
    setError(null);
    setSuccess(null);
  };

  const handleExtract = async () => {
    if (!selectedFile) return;
    
    setIsExtracting(true);
    setError(null);
    setSuccess(null);
    
    try {
      const data = await extractReceipt(selectedFile);
      setExtractedData(data);
    } catch (err) {
      setError(err.message || "An error occurred during extraction.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSubmit = async (formData) => {
    setIsSaving(true);
    setError(null);
    setSuccess(null);
    
    try {
      await saveReceipt(formData);
      setSuccess("Receipt saved successfully!");
      setExtractedData(null);
      setSelectedFile(null);
      await fetchHistory(); // Refresh table
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.message || "Failed to save receipt.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-12 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 flex items-center">
            <Sparkles className="mr-2 text-blue-500" /> 
            Flowbill
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm md:text-base">
            Upload a receipt to auto-fill your expenses using AI.
          </p>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Upload & Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">1. Upload Image</h2>
            <ReceiptUploader 
              onFileSelect={handleFileSelect} 
              selectedFile={selectedFile} 
              onClear={handleClearFile} 
            />
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleExtract}
                disabled={!selectedFile || isExtracting || extractedData}
                className={`
                  flex items-center justify-center px-6 py-2.5 rounded-xl font-medium transition-all
                  ${!selectedFile || isExtracting || extractedData
                    ? "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed" 
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md"}
                `}
              >
                {isExtracting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Extracting Data...
                  </>
                ) : (
                  <>Extract Data <Sparkles size={16} className="ml-2" /></>
                )}
              </button>
            </div>
          </div>

          {/* Status Messages */}
          {error && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 text-red-600 dark:text-red-400 flex items-start text-sm">
              <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/30 text-emerald-600 dark:text-emerald-400 flex items-start text-sm animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 className="w-5 h-5 mr-2 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* Form Area */}
          {isExtracting ? (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 flex justify-center items-center h-64">
               <LoadingState message="AI is reading the receipt..." />
            </div>
          ) : extractedData ? (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <ReceiptForm 
                  initialData={extractedData} 
                  onSubmit={handleSubmit}
                  onCancel={handleClearFile} 
               />
             </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 flex flex-col items-center justify-center text-center h-64 text-slate-400 dark:text-slate-500">
              <p className="text-sm">Upload a receipt and click "Extract Data" to review details here.</p>
            </div>
          )}
        </div>

        {/* Right Column: History */}
        <div className="lg:col-span-7">
           <div className="flex items-center justify-between mb-4">
             <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Saved Receipts</h2>
             <span className="text-sm text-slate-500 dark:text-slate-400">{receipts.length} total</span>
           </div>
           
           {isFetchingHistory ? (
             <LoadingState message="Loading history..." />
           ) : (
             <ReceiptHistory receipts={receipts} />
           )}
        </div>

      </div>
    </main>
  );
}
