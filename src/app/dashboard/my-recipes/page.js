'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { fetchAPI } from '@/lib/api';
import { FaEdit, FaTrash, FaEye, FaCoins, FaCheck, FaTimes } from 'react-icons/fa';

export default function MyRecipes() {
  const { user } = useAuth();
  
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit form state
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [editForm, setEditForm] = useState({
    recipeName: '',
    category: 'Breakfast',
    cuisineType: '',
    difficultyLevel: 'Medium',
    preparationTime: 30,
    ingredients: '',
    instructions: '',
    price: 0
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState('');

  const loadMyRecipes = async () => {
    setLoading(true);
    try {
      const data = await fetchAPI(`/recipes?authorEmail=${user.email}&limit=100`);
      setRecipes(data.recipes || []);
    } catch (err) {
      console.error("Error fetching own recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadMyRecipes();
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe? This action is irreversible.")) return;

    try {
      await fetchAPI(`/recipes/${id}`, { method: 'DELETE' });
      setRecipes(recipes.filter(r => r._id !== id));
    } catch (err) {
      console.error("Error deleting recipe:", err);
      alert(err.message || "Failed to delete recipe.");
    }
  };

  const handleStartEdit = (recipe) => {
    setEditingRecipe(recipe);
    setEditForm({
      recipeName: recipe.recipeName,
      category: recipe.category,
      cuisineType: recipe.cuisineType,
      difficultyLevel: recipe.difficultyLevel || 'Medium',
      preparationTime: recipe.preparationTime || 30,
      ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients.join('\n') : recipe.ingredients,
      instructions: recipe.instructions,
      price: recipe.price || 0
    });
    setEditError('');
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditError('');
    setEditLoading(true);

    try {
      await fetchAPI(`/recipes/${editingRecipe._id}`, {
        method: 'PUT',
        body: editForm
      });
      
      setEditingRecipe(null);
      loadMyRecipes(); // reload to get updated info
    } catch (err) {
      console.error("Error editing recipe:", err);
      setEditError(err.message || "Failed to update recipe.");
    } finally {
      setEditLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 flex-1">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-xs font-semibold text-muted-foreground">Retrieving your recipes...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="border-b border-border pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-foreground">My Recipes</h2>
          <p className="text-muted-foreground text-xs mt-1">Manage and edit the recipes you have shared on RecipeHub.</p>
        </div>
        <Link
          href="/dashboard/add-recipe"
          className="px-4 py-2 text-xs font-bold text-primary-foreground bg-primary hover:bg-primary/95 rounded-xl shadow-sm transition-colors"
        >
          Add New Recipe
        </Link>
      </div>

      {recipes.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-2xl flex flex-col justify-center items-center">
          <span className="text-4xl mb-4">🍳</span>
          <h3 className="text-base font-bold text-foreground mb-1">No recipes added yet</h3>
          <p className="text-muted-foreground text-xs max-w-xs mb-6">
            You haven&apos;t shared any recipes. Start adding your gourmet culinary creations!
          </p>
          <Link
            href="/dashboard/add-recipe"
            className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            Add First Recipe
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
          <table className="min-w-full divide-y divide-border bg-card text-left text-sm">
            <thead className="bg-secondary/40 text-xs font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Recipe Info</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Cuisine</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recipes.map((recipe) => (
                <tr key={recipe._id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={recipe.recipeImage || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=60'}
                      alt={recipe.recipeName}
                      className="h-10 w-10 rounded-lg object-cover border border-border shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-foreground truncate max-w-[200px]">{recipe.recipeName}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <span>{recipe.preparationTime} mins</span>
                        <span>&bull;</span>
                        <span>{recipe.difficultyLevel}</span>
                        {recipe.price > 0 && (
                          <>
                            <span>&bull;</span>
                            <span className="text-primary font-semibold">${recipe.price.toFixed(2)}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{recipe.category}</td>
                  <td className="px-6 py-4 text-muted-foreground">{recipe.cuisineType}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      recipe.status === 'reported'
                        ? 'bg-red-500/10 text-red-500 border-red-500/20'
                        : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                    }`}>
                      {recipe.status === 'reported' ? 'Reported' : 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <Link
                        href={`/recipes/${recipe._id}`}
                        className="p-2 border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground rounded-lg transition-colors"
                        title="View Details"
                      >
                        <FaEye className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        onClick={() => handleStartEdit(recipe)}
                        className="p-2 border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-primary rounded-lg transition-colors"
                        title="Edit Recipe"
                      >
                        <FaEdit className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(recipe._id)}
                        className="p-2 border border-border bg-card hover:bg-red-500/10 text-muted-foreground hover:text-red-500 rounded-lg transition-colors"
                        title="Delete Recipe"
                      >
                        <FaTrash className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Recipe Modal */}
      {editingRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-card w-full max-w-2xl rounded-2xl border border-border shadow-2xl p-6 relative my-8">
            <div className="flex justify-between items-center border-b border-border pb-3 mb-4">
              <h3 className="text-lg font-bold text-foreground">Edit Recipe: {editingRecipe.recipeName}</h3>
              <button
                onClick={() => setEditingRecipe(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {editError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 rounded-xl text-xs font-semibold text-center mb-4">
                {editError}
              </div>
            )}

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Recipe Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.recipeName}
                    onChange={(e) => setEditForm({ ...editForm, recipeName: e.target.value })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Category</label>
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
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
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Cuisine Type</label>
                  <input
                    type="text"
                    required
                    value={editForm.cuisineType}
                    onChange={(e) => setEditForm({ ...editForm, cuisineType: e.target.value })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                  />
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Difficulty</label>
                  <select
                    value={editForm.difficultyLevel}
                    onChange={(e) => setEditForm({ ...editForm, difficultyLevel: e.target.value })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                {/* Prep Time */}
                <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Preparation Time (minutes)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={editForm.preparationTime}
                    onChange={(e) => setEditForm({ ...editForm, preparationTime: parseInt(e.target.value) || 30 })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                  />
                </div>

                {/* Price (if premium user) */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                    <FaCoins className="text-primary" /> Recipe Price (USD, Set 0 for free)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    disabled={!user.isPremium}
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors disabled:opacity-50"
                  />
                  {!user.isPremium && (
                    <p className="text-[10px] text-muted-foreground mt-1">Upgrade to Premium to set a recipe price and sell recipes!</p>
                  )}
                </div>

                {/* Ingredients */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Ingredients (one per line)</label>
                  <textarea
                    required
                    rows="4"
                    value={editForm.ingredients}
                    onChange={(e) => setEditForm({ ...editForm, ingredients: e.target.value })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors font-sans"
                  />
                </div>

                {/* Instructions */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Instructions</label>
                  <textarea
                    required
                    rows="6"
                    value={editForm.instructions}
                    onChange={(e) => setEditForm({ ...editForm, instructions: e.target.value })}
                    className="w-full p-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-border mt-6">
                <button
                  type="button"
                  onClick={() => setEditingRecipe(null)}
                  className="px-4 py-2 border border-border rounded-xl text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editLoading}
                  className="px-5 py-2 bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-bold rounded-xl shadow-sm disabled:opacity-50 transition-colors"
                >
                  {editLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
