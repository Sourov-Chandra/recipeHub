'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { fetchAPI } from '@/lib/api';
import { FaClock, FaHeart, FaUser, FaLock, FaCoins, FaStar, FaExclamationTriangle, FaHeartBroken } from 'react-icons/fa';

export default function RecipeDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Likes and Favorites state
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favLoading, setFavLoading] = useState(false);

  // Report Modal state
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('Spam');
  const [reportLoading, setReportLoading] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  // Checkout Loading state
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    const loadRecipeDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchAPI(`/recipes/${id}`);
        setRecipe(data.recipe);
        setLikes(data.recipe.likesCount || 0);

        // Check if this recipe is in user's favorites
        if (user) {
          const favData = await fetchAPI('/favorites');
          const isFav = favData.favorites?.some(f => f._id === id);
          setIsFavorite(!!isFav);
        }
      } catch (err) {
        console.error("Load recipe details error:", err);
        setError(err.message || 'Failed to load recipe details.');
      } finally {
        setLoading(false);
      }
    };

    loadRecipeDetails();
  }, [id, user]);

  const handleLike = async () => {
    if (!user) {
      router.push(`/login?redirect=/recipes/${id}`);
      return;
    }
    if (hasLiked) return; // Prevent multiple likes in session

    try {
      const data = await fetchAPI(`/recipes/${id}/like`, { method: 'POST' });
      setLikes(data.likesCount);
      setHasLiked(true);
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user) {
      router.push(`/login?redirect=/recipes/${id}`);
      return;
    }

    setFavLoading(true);
    try {
      if (isFavorite) {
        await fetchAPI(`/favorites/${id}`, { method: 'DELETE' });
        setIsFavorite(false);
      } else {
        await fetchAPI('/favorites', {
          method: 'POST',
          body: { recipeId: id }
        });
        setIsFavorite(true);
      }
    } catch (err) {
      console.error("Favorite toggle error:", err);
    } finally {
      setFavLoading(false);
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=/recipes/${id}`);
      return;
    }

    setReportLoading(true);
    try {
      await fetchAPI(`/recipes/${id}/report`, {
        method: 'POST',
        body: { reason: reportReason }
      });
      setReportSuccess(true);
      setTimeout(() => {
        setShowReportModal(false);
        setReportSuccess(false);
      }, 2000);
    } catch (err) {
      console.error("Report error:", err);
    } finally {
      setReportLoading(false);
    }
  };

  const handlePurchase = async (type) => {
    if (!user) {
      router.push(`/login?redirect=/recipes/${id}`);
      return;
    }

    setCheckoutLoading(true);
    try {
      const body = { type };
      if (type === 'recipe') {
        body.recipeId = id;
      }
      
      const data = await fetchAPI('/payments/checkout', {
        method: 'POST',
        body
      });

      if (data.url) {
        window.location.href = data.url; // Redirect to Stripe Checkout
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert(err.message || "Failed to initialize payment checkout.");
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-sm font-semibold text-muted-foreground">Fetching delicious details...</span>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-card border border-border rounded-2xl text-center shadow-sm">
        <div className="text-4xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-foreground mb-2">Recipe Not Found</h2>
        <p className="text-sm text-muted-foreground mb-6">{error || "The recipe you are looking for might have been deleted."}</p>
        <button
          onClick={() => router.push('/browse')}
          className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-xl shadow-sm transition-colors"
        >
          Back to Browse
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Back Button */}
      <button
        onClick={() => router.push('/browse')}
        className="mb-6 flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
      >
        &larr; Back to Browse
      </button>

      {/* Hero Banner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left: Image */}
        <div className="lg:col-span-7 relative aspect-video w-full rounded-2xl overflow-hidden border border-border shadow-md bg-muted">
          <img
            src={recipe.recipeImage || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=60'}
            alt={recipe.recipeName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Summary info */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider mb-4 inline-block">
              {recipe.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground leading-tight mb-4">
              {recipe.recipeName}
            </h1>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-secondary/50 border border-border rounded-xl">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Cuisine</span>
                <span className="text-sm font-bold text-foreground">{recipe.cuisineType}</span>
              </div>
              <div className="p-3 bg-secondary/50 border border-border rounded-xl">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Prep Time</span>
                <span className="text-sm font-bold text-foreground">{recipe.preparationTime} mins</span>
              </div>
              <div className="p-3 bg-secondary/50 border border-border rounded-xl">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Difficulty</span>
                <span className="text-sm font-bold text-foreground">{recipe.difficultyLevel}</span>
              </div>
              <div className="p-3 bg-secondary/50 border border-border rounded-xl">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Created By</span>
                <span className="text-sm font-bold text-foreground flex items-center gap-1">
                  <FaUser className="text-primary h-3 w-3" />
                  <span className="truncate max-w-[100px]">{recipe.authorName || 'Guest Chef'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Interaction Bar */}
          <div className="border-t border-border pt-6 flex flex-wrap gap-3 items-center">
            {/* Like */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                hasLiked
                  ? 'bg-red-500/10 text-red-500 border-red-500/20'
                  : 'bg-card border-border hover:bg-secondary hover:text-red-500 text-muted-foreground'
              }`}
            >
              <FaHeart className={hasLiked ? 'text-red-500 scale-110' : 'text-muted-foreground'} />
              <span>{likes} {likes === 1 ? 'Like' : 'Likes'}</span>
            </button>

            {/* Favorite */}
            <button
              onClick={handleFavoriteToggle}
              disabled={favLoading}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                isFavorite
                  ? 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20'
                  : 'bg-card border-border hover:bg-secondary hover:text-yellow-500 text-muted-foreground'
              }`}
            >
              <FaStar className={isFavorite ? 'text-yellow-500 scale-110' : 'text-muted-foreground'} />
              <span>{isFavorite ? 'Favorited' : 'Add Favorite'}</span>
            </button>

            {/* Report */}
            <button
              onClick={() => setShowReportModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-card border border-border hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20 rounded-xl text-sm font-bold text-muted-foreground transition-all ml-auto"
            >
              <FaExclamationTriangle />
              <span>Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Details Grid - Locked state check */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Locked Recipe Section */}
        {recipe.isLocked ? (
          <div className="lg:col-span-12 border border-border bg-card rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-md relative overflow-hidden">
            {/* Blurred Backdrop Content for Aesthetics */}
            <div className="absolute inset-0 filter blur-md opacity-10 select-none pointer-events-none p-10 flex flex-col gap-6">
              <div className="h-6 bg-foreground rounded w-1/4"></div>
              <div className="h-4 bg-foreground rounded w-3/4"></div>
              <div className="h-4 bg-foreground rounded w-2/3"></div>
              <div className="h-6 bg-foreground rounded w-1/4 mt-6"></div>
              <div className="h-4 bg-foreground rounded w-5/6"></div>
            </div>

            <div className="relative z-10 max-w-md py-8 flex flex-col items-center">
              <div className="h-16 w-16 bg-primary/10 border border-primary/20 text-primary flex items-center justify-center rounded-2xl text-2xl shadow-sm mb-6">
                <FaLock />
              </div>
              <h2 className="text-2xl font-black text-foreground mb-3">Premium Recipe Locked</h2>
              <p className="text-sm text-muted-foreground mb-8">
                This is a premium chef-special recipe. To unlock the full list of ingredients and cook instructions, you can purchase this recipe individually or unlock unlimited recipes with a premium membership.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <button
                  onClick={() => handlePurchase('recipe')}
                  disabled={checkoutLoading}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-sm shadow-md disabled:opacity-50 transition-colors"
                >
                  <FaCoins /> Buy Recipe for ${recipe.price.toFixed(2)}
                </button>
                <button
                  onClick={() => handlePurchase('premium')}
                  disabled={checkoutLoading}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-secondary hover:bg-secondary/95 border border-border text-foreground font-bold rounded-xl text-sm shadow-sm disabled:opacity-50 transition-colors"
                >
                  <FaStar className="text-yellow-500" /> Get Premium ($19.99)
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Unlocked Content */
          <>
            {/* Ingredients */}
            <div className="lg:col-span-4 bg-card rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="text-lg font-bold text-foreground border-b border-border pb-3 mb-4">Ingredients</h3>
              <ul className="space-y-3">
                {recipe.ingredients?.map((ing, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="text-primary mt-1">&bull;</span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div className="lg:col-span-8 bg-card rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="text-lg font-bold text-foreground border-b border-border pb-3 mb-4">Cooking Instructions</h3>
              <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                {recipe.instructions}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-card w-full max-w-md rounded-2xl border border-border shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold text-foreground mb-4">Report Recipe</h3>

            {reportSuccess ? (
              <div className="text-center py-6">
                <span className="text-3xl mb-2 block">✅</span>
                <p className="text-sm font-semibold text-emerald-500">Report submitted successfully.</p>
                <p className="text-xs text-muted-foreground mt-1">An admin will review this recipe shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Reason</label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                  >
                    <option value="Spam">Spam</option>
                    <option value="Offensive Content">Offensive Content</option>
                    <option value="Copyright Issue">Copyright Issue</option>
                  </select>
                </div>
                <div className="flex gap-3 justify-end pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 border border-border rounded-xl text-sm font-semibold hover:bg-secondary transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reportLoading}
                    className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-xl disabled:opacity-50 transition-colors"
                  >
                    {reportLoading ? 'Submitting...' : 'Submit Report'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
