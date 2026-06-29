'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { FaUtensils, FaSun, FaMoon, FaBars, FaTimes, FaCrown, FaUserCircle } from 'react-icons/fa';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => pathname === path;

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Browse Recipes', href: '/browse' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary transition-transform duration-200 hover:scale-105">
              <FaUtensils className="h-6 w-6 animate-pulse" />
              <span>Recipe<span className="text-foreground">Hub</span></span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 px-1 text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  isActive(link.href) ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}

            {user && (
              <Link
                href={user.role === 'admin' ? '/dashboard/admin' : '/dashboard'}
                className={`relative py-2 px-1 text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  pathname.startsWith('/dashboard') ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <FaSun className="h-4 w-4" /> : <FaMoon className="h-4 w-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name}
                        className="h-8 w-8 rounded-full object-cover border border-primary"
                        onError={(e) => { e.target.src = ''; }} // fallback on error
                      />
                    ) : (
                      <FaUserCircle className="h-8 w-8 text-muted-foreground" />
                    )}
                    {user.isPremium && (
                      <span className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full p-0.5 text-[8px]" title="Premium Member">
                        <FaCrown />
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-medium hidden lg:inline max-w-[120px] truncate">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-xs font-semibold text-primary-foreground bg-primary hover:bg-primary/95 rounded-lg shadow-sm hover:shadow-md hover:scale-102 active:scale-98 transition-all duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary/95 rounded-lg shadow-sm hover:shadow-md hover:scale-102 active:scale-98 transition-all duration-200"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex md:hidden items-center gap-3">
            {/* Theme Toggle (Mobile) */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border bg-secondary text-foreground transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <FaSun className="h-4 w-4" /> : <FaMoon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary hover:bg-secondary focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card transition-all duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-secondary hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {user && (
              <Link
                href={user.role === 'admin' ? '/dashboard/admin' : '/dashboard'}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  pathname.startsWith('/dashboard')
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-secondary hover:text-primary'
                }`}
              >
                Dashboard
              </Link>
            )}

            {user ? (
              <div className="pt-4 pb-2 border-t border-border mt-4">
                <div className="flex items-center px-3 mb-3">
                  <div className="relative mr-3">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name}
                        className="h-9 w-9 rounded-full object-cover border border-primary"
                      />
                    ) : (
                      <FaUserCircle className="h-9 w-9 text-muted-foreground" />
                    )}
                    {user.isPremium && (
                      <span className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full p-0.5 text-[8px]">
                        <FaCrown />
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="text-base font-semibold truncate max-w-[180px]">{user.name}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-[180px]">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    logout();
                  }}
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-4 pb-2 border-t border-border mt-4 flex flex-col gap-2 px-3">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2 text-sm font-medium text-foreground border border-border hover:bg-secondary rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary/95 rounded-lg shadow-sm transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
