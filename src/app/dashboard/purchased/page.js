'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchAPI } from '@/lib/api';
import { FaCoins, FaEye, FaShoppingBag } from 'react-icons/fa';

export default function PurchasedRecipes() {
  const [purchased, setPurchased] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPurchased = async () => {
      setLoading(true);
      try {
        const data = await fetchAPI('/payments/purchased');
        setPurchased(data.purchasedRecipes || []);
      } catch (err) {
        console.error("Error loading purchased recipes:", err);
      } finally {
        setLoading(false);
      }
    };
    loadPurchased();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Retrieving purchased recipes...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">My Purchased Recipes</h2>
        <p className="text-muted-foreground text-xs mt-1">Unlock formulas and signature guides you purchased on the platform.</p>
      </div>

      {purchased.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-2xl flex flex-col justify-center items-center">
          <span className="text-4xl mb-4">🛒</span>
          <h3 className="text-base font-bold text-foreground mb-1">No recipes purchased yet</h3>
          <p className="text-muted-foreground text-xs max-w-xs mb-6">
            Browse premium recipes on RecipeHub and unlock them using simple Stripe checkout checks.
          </p>
          <Link
            href="/browse"
            className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            Browse Premium Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {purchased.map((recipe) => (
            <div key={recipe._id} className="group relative flex flex-col h-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img
                  src={recipe.recipeImage || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=60'}
                  alt={recipe.recipeName}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-black/60 text-white backdrop-blur-sm text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  {recipe.category}
                </span>
                <span className="absolute top-3 right-3 flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                  <span>Purchased</span>
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {recipe.recipeName}
                  </h3>
                  <div className="text-xs text-muted-foreground mt-1">
                    By <span className="font-semibold text-foreground">{recipe.authorName || 'Guest Chef'}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border">
                  <Link
                    href={`/recipes/${recipe._id}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-bold rounded-xl shadow-sm transition-all"
                  >
                    <FaEye /> View Unlocked Recipe
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
