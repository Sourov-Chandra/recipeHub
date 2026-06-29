'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { fetchAPI } from '@/lib/api';
import { FaCrown, FaBook, FaStar, FaHeart, FaCoins, FaCheckCircle } from 'react-icons/fa';

export default function UserDashboard() {
  const { user } = useAuth();
  
  const [stats, setStats] = useState({
    totalRecipes: 0,
    totalFavorites: 0,
    totalLikesReceived: 0
  });
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    if (!user) return;

    const loadStats = async () => {
      setLoading(true);
      try {
        // Fetch user's own recipes
        const recipesData = await fetchAPI(`/recipes?authorEmail=${user.email}&limit=100`);
        const ownRecipes = recipesData.recipes || [];
        const likes = ownRecipes.reduce((sum, r) => sum + (r.likesCount || 0), 0);

        // Fetch favorites
        const favData = await fetchAPI('/favorites');
        const favCount = favData.favorites?.length || 0;

        setStats({
          totalRecipes: ownRecipes.length,
          totalFavorites: favCount,
          totalLikesReceived: likes
        });
      } catch (err) {
        console.error("Error loading user dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, [user]);

  const handleUpgrade = async () => {
    setCheckoutLoading(true);
    try {
      const data = await fetchAPI('/payments/checkout', {
        method: 'POST',
        body: { type: 'premium' }
      });
      if (data.url) {
        window.location.href = data.url; // Redirect to Stripe checkout
      }
    } catch (err) {
      console.error("Stripe checkout redirection error:", err);
      alert("Failed to initialize Stripe checkout. Try again.");
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Gathering statistics...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-8">
      {/* Welcome & Premium Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-secondary/30 border border-border p-6 rounded-2xl">
        <div>
          <h2 className="text-2xl font-black text-foreground">Welcome Back, {user.name}!</h2>
          <p className="text-muted-foreground text-sm mt-1">Here is a quick look at your culinary activities and platform status.</p>
        </div>
        {user.isPremium ? (
          <div className="flex items-center gap-2 px-4 py-2.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 font-bold rounded-xl text-sm shrink-0">
            <FaCrown className="animate-bounce" />
            <span>Premium Lifetime Member</span>
          </div>
        ) : (
          <button
            onClick={handleUpgrade}
            disabled={checkoutLoading}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-sm shadow-md disabled:opacity-50 transition-colors shrink-0"
          >
            <FaCrown />
            <span>{checkoutLoading ? 'Redirecting...' : 'Upgrade to Premium'}</span>
          </button>
        )}
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Total Recipes */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500 flex items-center justify-center text-xl">
            <FaBook />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalRecipes}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">My Recipes</span>
          </div>
        </div>

        {/* Total Favorites */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 flex items-center justify-center text-xl">
            <FaStar />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalFavorites}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">Favorites</span>
          </div>
        </div>

        {/* Total Likes */}
        <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center text-xl">
            <FaHeart />
          </div>
          <div>
            <span className="text-2xl font-black text-foreground">{stats.totalLikesReceived}</span>
            <span className="text-xs font-semibold text-muted-foreground block uppercase tracking-wider mt-0.5">Likes Received</span>
          </div>
        </div>
      </div>

      {/* Premium Pitch block */}
      {!user.isPremium && (
        <div className="border border-border bg-gradient-to-r from-yellow-500/10 via-amber-500/5 to-transparent rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-black text-foreground flex items-center gap-2">
              <FaCrown className="text-yellow-500" /> Unlock Unlimited Recipe Publishing
            </h3>
            <p className="text-sm text-muted-foreground max-w-xl">
              Standard accounts are limited to publishing exactly 2 recipes. Upgrade to Premium for a flat fee of $19.99 to get a gold profile badge, write unlimited recipes, and unlock access to all chef-locked secrets.
            </p>
          </div>
          <button
            onClick={handleUpgrade}
            disabled={checkoutLoading}
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-sm shadow-md transition-colors shrink-0"
          >
            <FaCoins /> Get Premium Access
          </button>
        </div>
      )}

      {/* If Premium, show feature checklist */}
      {user.isPremium && (
        <div className="border border-border bg-card rounded-2xl p-6">
          <h3 className="text-base font-bold text-foreground mb-4">Premium Membership Benefits Unlocked</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <li className="flex items-center gap-2 text-sm text-foreground">
              <FaCheckCircle className="text-emerald-500 shrink-0" />
              <span>Unlimited recipe additions (No limits!)</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <FaCheckCircle className="text-emerald-500 shrink-0" />
              <span>Premium badge on navbar and profile</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <FaCheckCircle className="text-emerald-500 shrink-0" />
              <span>Free access to locked paid recipes</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <FaCheckCircle className="text-emerald-500 shrink-0" />
              <span>Priority indexing in Browse Recipes</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
