'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { fetchAPI } from '@/lib/api';
import RecipeCard from '@/components/RecipeCard';
import { FaSearch, FaChevronLeft, FaChevronRight, FaTimes, FaFilter } from 'react-icons/fa';

const CATEGORIES = ['Breakfast', 'Main Course', 'Dessert', 'Beverage', 'Salad', 'Soup', 'Appetizer'];

function BrowseRecipesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  
  const initialCategory = searchParams.get('category') ? searchParams.get('category').split(',') : [];
  const initialSearch = searchParams.get('search') || '';
  const initialPage = parseInt(searchParams.get('page')) || 1;

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState(initialCategory);
  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  
  const updateURL = (newSearch, newCategories, newPage) => {
    const params = new URLSearchParams();
    if (newSearch) params.set('search', newSearch);
    if (newCategories.length > 0) params.set('category', newCategories.join(','));
    if (newPage > 1) params.set('page', newPage.toString());

    router.push(`/browse?${params.toString()}`);
  };

  useEffect(() => {
    const loadRecipes = async () => {
      setLoading(true);
      try {
        let endpoint = `/recipes?page=${page}&limit=6`;
        if (searchQuery) endpoint += `&search=${encodeURIComponent(searchQuery)}`;
        if (selectedCategories.length > 0) {
          endpoint += `&category=${encodeURIComponent(selectedCategories.join(','))}`;
        }

        const data = await fetchAPI(endpoint);
        setRecipes(data.recipes || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      } catch (error) {
        console.error("Error loading recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    loadRecipes();
  }, [page, selectedCategories, searchParams]); 

  
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    updateURL(searchQuery, selectedCategories, 1);
  };

  const handleCategoryToggle = (category) => {
    let updated;
    if (selectedCategories.includes(category)) {
      updated = selectedCategories.filter(c => c !== category);
    } else {
      updated = [...selectedCategories, category];
    }
    setSelectedCategories(updated);
    setPage(1);
    updateURL(searchQuery, updated, 1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPage(1);
    updateURL('', [], 1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      updateURL(searchQuery, selectedCategories, newPage);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 flex-1 flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-foreground">Browse Recipes</h1>
        <p className="text-muted-foreground text-sm mt-1">Discover secret recipes, chef-specials, and community creations.</p>
      </div>

      {}
      <div className="bg-card rounded-2xl border border-border p-6 mb-8 shadow-sm flex flex-col gap-6">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by recipe name or cuisine type (e.g. Italian, Thai)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary rounded-xl text-sm outline-none transition-colors"
            />
            <FaSearch className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-sm shadow-sm transition-colors"
          >
            Search
          </button>
        </form>

        {}
        <div>
          <div className="flex items-center gap-2 mb-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            <FaFilter className="h-3 w-3 text-primary" /> Filter by Category
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategories.includes(category);
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryToggle(category)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200 ${
                    isSelected
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-secondary hover:bg-secondary/80 text-foreground border-border'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            {(searchQuery || selectedCategories.length > 0) && (
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-1 px-4 py-2 text-xs font-semibold text-red-500 bg-red-500/10 hover:bg-red-500/20 border border-transparent rounded-full transition-colors ml-auto"
              >
                <FaTimes /> Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 flex-1">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
          <span className="text-sm font-semibold text-muted-foreground">Loading recipes...</span>
        </div>
      ) : recipes.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border flex-1 flex flex-col justify-center items-center">
          <div className="text-4xl mb-4">🥣</div>
          <h3 className="text-lg font-bold text-foreground mb-1">No recipes found</h3>
          <p className="text-muted-foreground text-sm max-w-xs mb-6">
            Try adjusting your search criteria or categories to find what you are looking for.
          </p>
          <button
            onClick={handleClearFilters}
            className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-xl shadow-sm transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between">
          {}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>

          {}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border pt-6 mt-auto">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-medium bg-card text-foreground hover:bg-secondary disabled:opacity-50 disabled:pointer-events-none transition-colors"
              >
                <FaChevronLeft className="h-3.5 w-3.5" /> Previous
              </button>

              <div className="hidden sm:flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`h-9 w-9 flex items-center justify-center text-sm font-bold rounded-xl transition-all ${
                      p === page
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border bg-card text-foreground hover:bg-secondary'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <span className="text-sm font-semibold text-muted-foreground sm:hidden">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-medium bg-card text-foreground hover:bg-secondary disabled:opacity-50 disabled:pointer-events-none transition-colors"
              >
                Next <FaChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function BrowseRecipes() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[50vh] py-20 flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-sm font-semibold text-muted-foreground">Loading recipes...</span>
      </div>
    }>
      <BrowseRecipesContent />
    </Suspense>
  );
}
