'use client';
import { useState, useEffect } from 'react';
import { fetchAPI } from '@/lib/api';
import { FaCheck, FaTrash, FaExclamationTriangle } from 'react-icons/fa';

export default function RecipeReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReports = async () => {
    setLoading(true);
    try {
      const data = await fetchAPI('/admin/reports');
      setReports(data.reports || []);
    } catch (err) {
      console.error("Error fetching reports:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleAction = async (reportId, action) => {
    const confirmMessage = action === 'remove'
      ? "Are you sure you want to remove the reported recipe? This will delete it from the system."
      : "Are you sure you want to dismiss this report? The recipe will remain active.";
      
    if (!window.confirm(confirmMessage)) return;

    try {
      await fetchAPI(`/admin/reports/${reportId}/${action}`, { method: 'DELETE' });
      setReports(reports.filter(rep => rep._id !== reportId));
    } catch (err) {
      console.error(`Error resolving report via ${action}:`, err);
      alert("Failed to resolve report.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Retrieving reports...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">Recipe Reports</h2>
        <p className="text-muted-foreground text-xs mt-1">Review recipes flagged by the community for spam, offensive content, or copyright issues.</p>
      </div>

      {reports.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-2xl flex flex-col justify-center items-center">
          <span className="text-4xl mb-4">✅</span>
          <h3 className="text-base font-bold text-foreground mb-1">No pending reports</h3>
          <p className="text-muted-foreground text-xs max-w-xs">
            Clean plate! All community flag reports have been reviewed and resolved.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
          <table className="min-w-full divide-y divide-border bg-card text-left text-sm">
            <thead className="bg-secondary/40 text-xs font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Report Details</th>
                <th className="px-6 py-4">Reporter</th>
                <th className="px-6 py-4">Reason</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reports.map((report) => (
                <tr key={report._id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-foreground">{report.recipeName || 'Recipe'}</div>
                    <div className="text-[10px] text-muted-foreground">ID: {report.recipeId}</div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{report.reporterEmail}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-500 bg-red-500/10 border border-transparent rounded-lg px-2.5 py-1">
                      <FaExclamationTriangle className="h-3 w-3" />
                      <span>{report.reason}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleAction(report._id, 'dismiss')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 border border-emerald-500/20 text-emerald-500 bg-emerald-500/5 hover:bg-emerald-500/10 text-xs font-semibold rounded-xl transition-colors"
                        title="Dismiss Report"
                      >
                        <FaCheck /> Dismiss
                      </button>
                      <button
                        onClick={() => handleAction(report._id, 'remove')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 border border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 text-xs font-semibold rounded-xl transition-colors"
                        title="Remove Recipe"
                      >
                        <FaTrash /> Remove Recipe
                      </button>
                    </div>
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
