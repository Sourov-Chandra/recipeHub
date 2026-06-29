'use client';
import Link from 'next/link';
import { FaUtensils, FaHome } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="max-w-md w-full bg-card border border-border p-8 sm:p-10 rounded-2xl shadow-xl flex flex-col items-center">
        {/* Chef Icon / Illustration */}
        <div className="relative mb-6">
          <div className="h-24 w-24 bg-primary/10 border border-primary/20 text-primary flex items-center justify-center rounded-3xl text-4xl shadow-sm animate-pulse">
            <FaUtensils />
          </div>
          <span className="absolute -bottom-2 -right-2 bg-red-500 text-white rounded-full px-2.5 py-0.5 text-xs font-bold border-2 border-card shadow-sm">
            404
          </span>
        </div>

        <h1 className="text-2xl font-black text-foreground mb-2">Recipe Missing!</h1>
        <p className="text-sm text-muted-foreground mb-8">
          The page or recipe you are looking for has been spilled, moved, or deleted from our cookbook catalog. Let&apos;s get you back to safety.
        </p>

        <Link
          href="/"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground font-bold rounded-xl text-sm shadow-md hover:scale-102 active:scale-98 transition-all duration-200"
        >
          <FaHome />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
