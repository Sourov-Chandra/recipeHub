'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { fetchAPI } from '@/lib/api';
import { FaImage, FaPlusCircle, FaCoins, FaCrown, FaUtensils } from 'react-icons/fa';

export default function AddRecipe() {
  const router = useRouter();
  const { user } = useAuth();

  const [recipeName, setRecipeName] = useState('');
  const [category, setCategory] = useState('Breakfast');
  const [cuisineType, setCuisineType] = useState('');
  const [difficultyLevel, setDifficultyLevel] = useState('Medium');
  const [preparationTime, setPreparationTime] = useState(30);
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [price, setPrice] = useState(0);
  
  // Image states
  const [recipeImage, setRecipeImage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Count check for non-premium user warning
  const [recipeCount, setRecipeCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    
    const checkRecipeCount = async () => {
      try {
        const data = await fetchAPI(`/recipes?authorEmail=${user.email}&limit=10`);
        setRecipeCount(data.recipes?.length || 0);
      } catch (err) {
        console.error("Error checking recipe count:", err);
      }
    };
    checkRecipeCount();
  }, [user]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=4469c83cac9af75acd7b86e5916f2f5f`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setRecipeImage(data.data.url);
      } else {
        setError("Failed to upload image to imgbb. Please paste a URL manually.");
      }
    } catch (err) {
      console.error("Imgbb upload error:", err);
      setError("Image upload failed. Try pasting an external URL instead.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!recipeName || !category || !cuisineType || !ingredients || !instructions) {
      setError("Please fill in all required fields.");
      return;
    }

    // Client-side limit check for non-premium
    if (!user.isPremium && user.role !== 'admin' && recipeCount >= 2) {
      setError("Limit reached! Standard members are limited to exactly 2 recipe publications. Upgrade to Premium to unlock unlimited uploads.");
      return;
    }

    setLoading(true);
    try {
      await fetchAPI('/recipes', {
        method: 'POST',
        body: {
          recipeName,
          recipeImage,
          category,
          cuisineType,
          difficultyLevel,
          preparationTime,
          ingredients,
          instructions,
          price: parseFloat(price) || 0
        }
      });
      router.push('/dashboard/my-recipes');
    } catch (err) {
      console.error("Add recipe fail:", err);
      setError(err.message || "Failed to publish recipe.");
    } finally {
      setLoading(false);
    }
  };

  const isLimitReached = !user?.isPremium && user?.role !== 'admin' && recipeCount >= 2;

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-bold text-foreground">Add New Recipe</h2>
        <p className="text-muted-foreground text-xs mt-1">Share your signature recipe with the RecipeHub community.</p>
      </div>

      {isLimitReached && (
        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-semibold">
            ⚠️ You have reached the limit of 2 recipes for standard users. Become a premium member to publish unlimited recipes!
          </div>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 bg-primary text-primary-foreground font-bold rounded-xl text-xs shadow-sm hover:scale-102 transition-transform shrink-0"
          >
            Go Premium
          </button>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Name */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Recipe Name *</label>
            <div className="relative">
              <input
                type="text"
                required
                disabled={isLimitReached}
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                placeholder="Grandma's Special Lasagna"
                className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
              />
              <FaUtensils className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Category *</label>
            <select
              value={category}
              disabled={isLimitReached}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Main Course">Main Course</option>
              <option value="Dessert">Dessert</option>
              <option value="Beverage">Beverage</option>
              <option value="Salad">Salad</option>
              <option value="Soup">Soup</option>
              <option value="Appetizer">Appetizer</option>
            </select>
          </div>

          {/* Cuisine */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Cuisine Type *</label>
            <input
              type="text"
              required
              disabled={isLimitReached}
              value={cuisineType}
              onChange={(e) => setCuisineType(e.target.value)}
              placeholder="Italian, Japanese, fusion..."
              className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
            />
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Difficulty Level *</label>
            <select
              value={difficultyLevel}
              disabled={isLimitReached}
              onChange={(e) => setDifficultyLevel(e.target.value)}
              className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Prep Time */}
          <div>
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Preparation Time (minutes) *</label>
            <input
              type="number"
              required
              min="1"
              disabled={isLimitReached}
              value={preparationTime}
              onChange={(e) => setPreparationTime(parseInt(e.target.value) || 30)}
              placeholder="45"
              className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
            />
          </div>

          {/* Recipe Image Upload (imgbb) */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Recipe Image</label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  disabled={isLimitReached}
                  value={recipeImage}
                  onChange={(e) => setRecipeImage(e.target.value)}
                  placeholder="https://example.com/recipe.jpg"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
                />
                <FaImage className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              </div>

              <label className="px-4 py-3 border border-border bg-card text-foreground hover:bg-secondary rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer flex items-center shrink-0">
                <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading || isLimitReached}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">Upload a photo of your recipe directly (via imgbb) or paste an external URL.</p>
          </div>

          {/* Price (Only active if user isPremium) */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
              <FaCoins className="text-primary" /> Recipe Price (USD, Set 0 for free)
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min="0"
                disabled={!user.isPremium || isLimitReached}
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                placeholder="4.99"
                className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
              />
            </div>
            {!user.isPremium && (
              <p className="text-[10px] text-yellow-500 font-medium mt-1 flex items-center gap-1">
                <FaCrown /> Premium membership is required to set a price and sell recipes.
              </p>
            )}
          </div>

          {/* Ingredients */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Ingredients (one per line) *</label>
            <textarea
              required
              rows="4"
              disabled={isLimitReached}
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="2 cups of Flour&#10;1 tsp Salt&#10;3 fresh Eggs"
              className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors font-sans disabled:opacity-50"
            />
          </div>

          {/* Instructions */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Instructions *</label>
            <textarea
              required
              rows="6"
              disabled={isLimitReached}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="1. Preheat the oven to 375°F.&#10;2. Whisk eggs and flour in a medium bowl..."
              className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || uploading || isLimitReached}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-bold rounded-xl shadow-md transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none active:scale-98"
        >
          <FaPlusCircle />
          <span>{loading ? 'Publishing...' : 'Publish Recipe'}</span>
        </button>
      </form>
    </div>
  );
}
