"use client";
import { Suspense } from "react";
import BrowseRecipesContent from "@/components/BrowseRecipesContent";

export default function BrowseRecipes() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center min-h-[50vh] py-20 flex-1">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent mb-4" />
          <span className="text-sm font-semibold text-muted-foreground">
            Loading recipes...
          </span>
        </div>
      }
    >
      <BrowseRecipesContent />
    </Suspense>
  );
}
