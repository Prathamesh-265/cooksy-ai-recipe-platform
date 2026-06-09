"use client";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { ArrowLeft, Loader2, ChefHat, Globe } from "lucide-react";
import Link from "next/link";
import useFetch from "@/hooks/use-fetch";
import RecipeCard from "@/components/RecipeCard";

export default function RecipeGrid({
  type, // "category" or "cuisine"
  value, // actual category/cuisine name
  fetchAction, // server action to fetch meals
  backLink = "/dashboard",
}) {
  const { loading, data, fn: fetchMeals } = useFetch(fetchAction);

  useEffect(() => {
    if (value) {
      // Capitalize first letter for API call
      const formattedValue = decodeURIComponent(value)
        .split("-")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(" ");

      fetchMeals(formattedValue);
    }
  }, [value]);

  const meals = data?.meals || [];

  const displayName = decodeURIComponent(value || "").replace(/-/g, " "); // Convert "saudi-arabian" to "saudi arabian"

  return (
    <div className="min-h-screen bg-stone-50 pt-14 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href={backLink}
            className="inline-flex items-center gap-2 text-stone-600 hover:text-orange-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold text-stone-900 capitalize tracking-tight leading-tight">
            {displayName}{" "}
            <span className="text-orange-600">
              {type === "cuisine" ? "Cuisine" : "Recipes"}
            </span>
          </h1>

          {!loading && meals.length > 0 && (
            <p className="text-stone-600 mt-2">
              {meals.length} delicious {displayName}{" "}
              {type === "cuisine" ? "dishes" : "recipes"} to try
            </p>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col justify-center items-center py-20">
            <Loader2 className="w-10 h-10 text-orange-600 animate-spin mb-4" />
            <p className="text-stone-500">Loading recipes...</p>
          </div>
        )}

        {/* Meals Grid - Using RecipeCard */}
        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <RecipeCard key={meal.idMeal} recipe={meal} variant="grid" />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && meals.length === 0 && (
          <div className="text-center py-20">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-orange-50">
              <ChefHat className="h-8 w-8 text-orange-600" />
            </div>

            <h3 className="font-serif text-3xl text-stone-900 mb-3">
              Nothing on the Menu Yet
            </h3>

            <p className="text-stone-600 max-w-md mx-auto mb-8">
              We couldn't find any {displayName}{" "}
              {type === "cuisine" ? "dishes" : "recipes"} right now. Discover
              other cuisines and find your next favorite meal.
            </p>

            <Link href={backLink}>
              <Button className="bg-orange-600 hover:bg-orange-700 text-white transition-all duration-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Explore More Recipes
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
