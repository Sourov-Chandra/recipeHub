'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fetchAPI } from '@/lib/api';
import RecipeCard from '@/components/RecipeCard';
import { FaUtensils, FaUsers, FaCrown, FaStar, FaChevronRight, FaFire, FaBook } from 'react-icons/fa';

// Mock recipes to render if the backend database is empty
const mockFeaturedRecipes = [
  {
    _id: 'featured-1',
    recipeName: 'Gourmet Beef Wellington',
    recipeImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60',
    category: 'Main Course',
    cuisineType: 'British',
    preparationTime: 90,
    difficultyLevel: 'Hard',
    authorName: 'Chef Gordon',
    likesCount: 154,
    price: 0
  },
  {
    _id: 'featured-2',
    recipeName: 'Authentic Italian Tiramisu',
    recipeImage: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=60',
    category: 'Dessert',
    cuisineType: 'Italian',
    preparationTime: 45,
    difficultyLevel: 'Medium',
    authorName: 'Nonna Maria',
    likesCount: 232,
    price: 0
  },
  {
    _id: 'featured-3',
    recipeName: 'Avocado Toast with Poached Egg',
    recipeImage: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop&q=60',
    category: 'Breakfast',
    cuisineType: 'American',
    preparationTime: 15,
    difficultyLevel: 'Easy',
    authorName: 'Sarah Jenkins',
    likesCount: 88,
    price: 0
  }
];

const mockPopularRecipes = [
  {
    _id: 'popular-1',
    recipeName: 'Creamy Garlic Butter Shrimp Pasta',
    recipeImage: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=60',
    category: 'Main Course',
    cuisineType: 'Italian',
    preparationTime: 25,
    difficultyLevel: 'Easy',
    authorName: 'Chef Jessica',
    likesCount: 420,
    price: 0
  },
  {
    _id: 'popular-2',
    recipeName: 'Double Chocolate Fudge Brownies',
    recipeImage: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=60',
    category: 'Dessert',
    cuisineType: 'American',
    preparationTime: 35,
    difficultyLevel: 'Easy',
    authorName: 'Baking Enthusiast',
    likesCount: 388,
    price: 0
  },
  {
    _id: 'popular-3',
    recipeName: 'Spicy Thai Green Curry',
    recipeImage: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&auto=format&fit=crop&q=60',
    category: 'Main Course',
    cuisineType: 'Thai',
    preparationTime: 40,
    difficultyLevel: 'Medium',
    authorName: 'Siam Flavors',
    likesCount: 312,
    price: 0
  }
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        // Fetch featured
        const featuredData = await fetchAPI('/recipes?isFeatured=true&limit=3');
        if (featuredData && featuredData.recipes && featuredData.recipes.length > 0) {
          setFeatured(featuredData.recipes);
        } else {
          setFeatured(mockFeaturedRecipes);
        }

        // Fetch popular (We query first 3 items sorted by likes on frontend or just get general recipes)
        const recipesData = await fetchAPI('/recipes?limit=10');
        if (recipesData && recipesData.recipes && recipesData.recipes.length > 0) {
          const sorted = [...recipesData.recipes].sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0));
          setPopular(sorted.slice(0, 3));
        } else {
          setPopular(mockPopularRecipes);
        }
      } catch (error) {
        console.error("Error loading home page data, using mock fallback:", error);
        setFeatured(mockFeaturedRecipes);
        setPopular(mockPopularRecipes);
      }
    };
    loadHomeData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const categories = [
    { name: 'Breakfast', icon: '🥞', count: 124, bg: 'from-orange-400 to-amber-500' },
    { name: 'Main Course', icon: '🍗', count: 489, bg: 'from-rose-500 to-pink-500' },
    { name: 'Dessert', icon: '🍰', count: 322, bg: 'from-yellow-400 to-orange-500' },
    { name: 'Beverage', icon: '🍹', count: 88, bg: 'from-sky-400 to-blue-500' },
    { name: 'Salad', icon: '🥗', count: 145, bg: 'from-emerald-400 to-teal-500' },
    { name: 'Soup', icon: '🍲', count: 96, bg: 'from-indigo-400 to-purple-500' }
  ];

  return (
    <div className="flex flex-col flex-1 w-full overflow-hidden">
      {/* Banner Section */}
      <section className="relative bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent py-20 lg:py-32 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider mb-6"
            >
              🍽️ Cook Like a Pro
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-foreground mb-6"
            >
              Discover & Share <br />
              <span className="text-primary bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">Culinary Masterpieces</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-8"
            >
              Welcome to RecipeHub, the ultimate community where food lovers publish signature recipes, save family favorites, unlock premium formulas, and learn from top home chefs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/browse"
                className="px-8 py-4 text-base font-bold text-primary-foreground bg-primary hover:bg-primary/95 rounded-xl shadow-lg hover:shadow-xl hover:scale-102 active:scale-98 transition-all duration-200"
              >
                Browse Recipes
              </Link>
              <Link
                href="/register"
                className="px-8 py-4 text-base font-bold text-foreground bg-secondary hover:bg-secondary/95 border border-border rounded-xl shadow-sm hover:scale-102 active:scale-98 transition-all duration-200"
              >
                Join Community
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-full aspect-square max-w-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-card transform rotate-3 hover:rotate-0 transition-transform duration-500"
            >
              <img
                src="https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=600&auto=format&fit=crop&q=80"
                alt="Delicious Salad Bowl"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm p-4 rounded-2xl border border-border flex items-center gap-3">
                <span className="text-2xl">🥗</span>
                <div>
                  <h4 className="text-xs font-bold text-foreground">Mediterranean Citrus Salad</h4>
                  <p className="text-[10px] text-muted-foreground">Featured recipe of the week</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Top Choice</span>
              <h2 className="text-3xl font-black tracking-tight text-foreground flex items-center gap-2">
                <FaStar className="text-yellow-500 h-6 w-6" /> Featured Recipes
              </h2>
            </div>
            <Link href="/browse?isFeatured=true" className="text-sm font-semibold text-primary hover:text-primary/90 flex items-center gap-1 mt-4 md:mt-0 transition-colors">
              View all featured <FaChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featured.map((recipe) => (
              <motion.div key={recipe._id} variants={itemVariants}>
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Extra Section 1: Culinary Categories */}
      <section className="py-20 bg-secondary/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Quick Filter</span>
          <h2 className="text-3xl font-black tracking-tight text-foreground mb-4">
            Explore Culinary Categories
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            Click on any category to view tailored dishes. Discover quick breakfasts, savory main courses, desserts, or cool beverages.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat, idx) => (
              <Link
                key={cat.name}
                href={`/browse?category=${encodeURIComponent(cat.name)}`}
                className="group relative flex flex-col items-center justify-center p-6 bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${cat.bg} text-white flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform duration-200 mb-4`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">{cat.name}</h3>
                <span className="text-xs text-muted-foreground mt-1">{cat.count} recipes</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Recipes Section */}
      <section className="py-20 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Trending Now</span>
              <h2 className="text-3xl font-black tracking-tight text-foreground flex items-center gap-2">
                <FaFire className="text-orange-500 h-6 w-6" /> Popular Recipes
              </h2>
            </div>
            <Link href="/browse" className="text-sm font-semibold text-primary hover:text-primary/90 flex items-center gap-1 mt-4 md:mt-0 transition-colors">
              Explore all recipes <FaChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {popular.map((recipe) => (
              <motion.div key={recipe._id} variants={itemVariants}>
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Extra Section 2: Platform Stats */}
      <section className="py-20 bg-gradient-to-b from-card to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Platform Health</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground mb-6">
                Loved by Food Lovers, Built for Passionate Cooks
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our platform brings chefs of all experience levels together. Whether you are searching for simple quick lunches, exotic cuisine types, or looking to share and review creations with friends, we have the tools you need.
              </p>
              <div className="flex gap-4 items-center">
                <div className="flex -space-x-2">
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-card" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="avatar" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-card" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="avatar" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-card" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="avatar" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-card" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" alt="avatar" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">Joined by 12,000+ chefs worldwide</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card p-8 rounded-2xl border border-border text-center hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                <FaBook className="h-8 w-8 text-primary mx-auto mb-4" />
                <div className="text-3xl font-black text-foreground">1,240+</div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Shared Recipes</div>
              </div>
              <div className="bg-card p-8 rounded-2xl border border-border text-center hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                <FaUsers className="h-8 w-8 text-primary mx-auto mb-4" />
                <div className="text-3xl font-black text-foreground">5,420+</div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Active Chefs</div>
              </div>
              <div className="bg-card p-8 rounded-2xl border border-border text-center hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                <FaCrown className="h-8 w-8 text-primary mx-auto mb-4" />
                <div className="text-3xl font-black text-foreground">480+</div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Premium Members</div>
              </div>
              <div className="bg-card p-8 rounded-2xl border border-border text-center hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                <FaUtensils className="h-8 w-8 text-primary mx-auto mb-4" />
                <div className="text-3xl font-black text-foreground">32+</div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Cuisine Types</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
