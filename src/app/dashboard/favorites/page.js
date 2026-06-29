'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchAPI } from '@/lib/api';
import { FaTrash, FaEye, FaHeartBroken } from 'react-icons/fa';

export default function MyFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const data = await fetchAPI('/favorites');
      setFavorites(data.favorites || []);
    } catch (err) {
      console.error("Error loading favorites:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (recipeId) => {
    try {
      await fetchAPI(`/favorites/${recipeId}`, { method: 'DELETE' });
      setFavorites(favorites.filter(fav => fav._id !== recipeId));
    } catch (err) {
      console.error("Remove favorite error:", err);
      alert("Failed to remove recipe from favorites.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Retrieving favorites...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">My Favorites</h2>
        <p className="text-muted-foreground text-xs mt-1">Keep track of the recipes you love and want to cook again.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-2xl flex flex-col justify-center items-center">
          <span className="text-4xl mb-4">❤️</span>
          <h3 className="text-base font-bold text-foreground mb-1">No favorites saved yet</h3>
          <p className="text-muted-foreground text-xs max-w-xs mb-6">
            Explore recipes on RecipeHub and click &quot;Add Favorite&quot; to save them here.
          </p>
          <Link
            href="/browse"
            className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            Find Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {favorites.map((recipe) => (
            <div key={recipe._id} className="group relative flex flex-col h-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
              {/* Recipe Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img
                  src={recipe.recipeImage || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=60'}
                  alt={recipe.recipeName}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-black/60 text-white backdrop-blur-sm text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  {recipe.category}
                </span>
              </div>

              {/* Info Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {recipe.recipeName}
                  </h3>
                  <div className="text-xs text-muted-foreground mt-1">
                    Cuisine: <span className="font-semibold text-foreground">{recipe.cuisineType}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-3 border-t border-border">
                  <Link
                    href={`/recipes/${recipe._id}`}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-4 py-2 border border-border hover:bg-secondary text-xs font-bold rounded-xl text-foreground transition-colors"
                  >
                    <FaEye /> View
                  </Link>
                  <button
                    onClick={() => handleRemove(recipe._id)}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 border border-transparent hover:bg-red-500/10 text-red-500 text-xs font-bold rounded-xl transition-colors"
                    title="Remove from favorites"
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
