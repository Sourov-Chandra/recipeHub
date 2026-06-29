'use client';
import { useState, useEffect } from 'react';
import { fetchAPI } from '@/lib/api';
import { FaUsers, FaBook, FaCrown, FaExclamationTriangle } from 'react-icons/fa';

export default function AdminOverview() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRecipes: 0,
    totalPremium: 0,
    totalReports: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      try {
        const data = await fetchAPI('/admin/stats');
        setStats(data.stats);
      } catch (err) {
        console.error("Error loading admin stats:", err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Gathering system metrics...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">Admin Overview</h2>
        <p className="text-muted-foreground text-xs mt-1">Monitor RecipeHub operations, membership metrics, and platform activities.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Users */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center text-xl">
            <FaUsers />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalUsers}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">Total Users</span>
          </div>
        </div>

        {/* Total Recipes */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500 flex items-center justify-center text-xl">
            <FaBook />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalRecipes}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">Total Recipes</span>
          </div>
        </div>

        {/* Total Premium Members */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 flex items-center justify-center text-xl">
            <FaCrown />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalPremium}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">Premium Users</span>
          </div>
        </div>

        {/* Total Pending Reports */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center text-xl">
            <FaExclamationTriangle />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalReports}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">Pending Reports</span>
          </div>
        </div>
      </div>
    </div>
  );
}
