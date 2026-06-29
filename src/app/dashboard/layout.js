'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { FaChartBar, FaBook, FaPlusCircle, FaStar, FaShoppingBag, FaUser, FaUsers, FaExclamationTriangle, FaExchangeAlt } from 'react-icons/fa';

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
        <span className="text-sm font-semibold text-muted-foreground">Checking authentication...</span>
      </div>
    );
  }

  if (!user) return null; // Avoid rendering content during redirect

  const isAdmin = user.role === 'admin';

  const userNavItems = [
    { name: 'Overview', href: '/dashboard', icon: FaChartBar },
    { name: 'My Recipes', href: '/dashboard/my-recipes', icon: FaBook },
    { name: 'Add Recipe', href: '/dashboard/add-recipe', icon: FaPlusCircle },
    { name: 'Favorites', href: '/dashboard/favorites', icon: FaStar },
    { name: 'Purchased Recipes', href: '/dashboard/purchased', icon: FaShoppingBag },
    { name: 'My Profile', href: '/dashboard/profile', icon: FaUser },
  ];

  const adminNavItems = [
    { name: 'Admin Overview', href: '/dashboard/admin', icon: FaChartBar },
    { name: 'Manage Users', href: '/dashboard/admin/users', icon: FaUsers },
    { name: 'Manage Recipes', href: '/dashboard/admin/recipes', icon: FaBook },
    { name: 'Recipe Reports', href: '/dashboard/admin/reports', icon: FaExclamationTriangle },
    { name: 'Transactions', href: '/dashboard/admin/transactions', icon: FaExchangeAlt },
    { name: 'My Profile', href: '/dashboard/profile', icon: FaUser },
  ];

  const currentNavItems = isAdmin ? adminNavItems : userNavItems;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex-1 flex flex-col lg:flex-row gap-8 w-full">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-card border border-border rounded-2xl p-5 shadow-sm h-fit shrink-0">
        <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
          <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-black">
            {user.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-foreground truncate">{user.name}</h4>
            <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary mt-1 inline-block">
              {user.role}
            </span>
          </div>
        </div>

        <nav className="space-y-1">
          {currentNavItems.map((item) => {
            const Icon = item.icon;
            const isItemActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
                  isItemActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col min-w-0">
        {children}
      </main>
    </div>
  );
}
