import Link from 'next/link';
import { FaClock, FaHeart, FaUser, FaLock, FaCoins } from 'react-icons/fa';

export default function RecipeCard({ recipe }) {
  const getDifficultyColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'easy': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case 'hard': return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
      default: return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    }
  };

  const isPaid = recipe.price && recipe.price > 0;

  return (
    <div className="group flex flex-col h-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
      {/* Recipe Image & Badges */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {recipe.recipeImage ? (
          <img
            src={recipe.recipeImage}
            alt={recipe.recipeName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=60';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm font-medium">
            No Image Provided
          </div>
        )}

        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-black/60 text-white backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded-full">
          {recipe.category}
        </span>

        {/* Price/Lock Badge */}
        {isPaid && (
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            <FaCoins className="h-3 w-3" />
            <span>${recipe.price.toFixed(2)}</span>
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Name */}
        <h3 className="text-lg font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors mb-2">
          {recipe.recipeName}
        </h3>

        {/* Cuisine & Difficulty & Prep Time Row */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs border border-border bg-secondary px-2 py-0.5 rounded-md font-medium text-muted-foreground">
            {recipe.cuisineType}
          </span>
          <span className={`text-xs border px-2 py-0.5 rounded-md font-medium ${getDifficultyColor(recipe.difficultyLevel)}`}>
            {recipe.difficultyLevel}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
            <FaClock className="h-3.5 w-3.5 text-primary" />
            <span>{recipe.preparationTime} mins</span>
          </span>
        </div>

        {/* Author & Likes */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <FaUser className="h-3 w-3 text-primary" />
            <span className="font-medium max-w-[120px] truncate">{recipe.authorName || 'Guest Chef'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
            <FaHeart className="h-3.5 w-3.5 text-red-500" />
            <span>{recipe.likesCount || 0}</span>
          </div>
        </div>

        {/* Details Button */}
        <Link
          href={`/recipes/${recipe._id}`}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl text-primary-foreground bg-primary hover:bg-primary/95 group-hover:shadow-md transition-all duration-200"
        >
          {isPaid && recipe.isLocked !== false ? (
            <>
              <FaLock className="h-3.5 w-3.5" />
              <span>Unlock Details</span>
            </>
          ) : (
            <span>View Recipe</span>
          )}
        </Link>
      </div>
    </div>
  );
}
