import React from "react";
import { Globe, ArrowRight, Flame, ChefHat } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  getRecipeOfTheDay,
  getCategories,
  getAreas,
} from "@/actions/mealdb.actions";
import { getCategoryIcon } from "@/lib/data";
import CuisineGrid from "@/components/CuisineGrid";
export default async function DashboardPage() {
  // Fetch data server-side — run all three independently, in parallel,
  // instead of waiting for each one before starting the next
  const [recipeData, categoriesData, areasData] = await Promise.all([
    getRecipeOfTheDay(),
    getCategories(),
    getAreas(),
  ]);

  const recipeOfTheDay = recipeData?.recipe;
  const categories = categoriesData?.categories || [];
  const areas = areasData?.areas || [];

  return (
    <div className="min-h-screen bg-stone-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-4xl md:text-7xl font-bold text-stone-900 mb-4 tracking-tight leading-tight">
            Fresh Recipes, Crafted Daily
          </h1>
          <p className="text-base md:text-xl text-stone-600 font-light max-w-2xl">
            Discover thousands of recipes from around the world. Cook, create,
            and savor.
          </p>
        </div>

        {/* Recipe of the Day - Hero Section */}
        {recipeOfTheDay && (
          <section className="mb-16 md:mb-24 relative">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="w-6 h-6 text-orange-600" />
              <h2 className="text-3xl font-serif font-bold text-stone-900">
                Recipe of the Day
              </h2>
            </div>

            <div className="absolute top-20 left-5 z-10 flex items-center gap-3 mb-6">
              <Badge
                variant="outline"
                className="border-2 border-orange-600 text-orange-700 bg-orange-50 font-bold uppercase tracking-wide"
              >
                <Flame className="mr-1 w-4 h-4" />
                Today&apos;s Special
              </Badge>
            </div>

            <Link
              href={`/recipe?cook=${encodeURIComponent(
                recipeOfTheDay.strMeal,
              )}`}
            >
              <div className="relative overflow-hidden rounded-lg bg-white border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative aspect-4/3 md:aspect-auto border-b border-stone-200 md:border-b-0 md:border-r">
                    <Image
                      src={recipeOfTheDay.strMealThumb}
                      alt={recipeOfTheDay.strMeal}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-12 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-2 mb-6">
                      <Badge
                        variant="outline"
                        className="border-2 border-orange-600 text-orange-700 bg-orange-50 font-bold"
                      >
                        {recipeOfTheDay.strCategory}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="border-2 border-stone-900 text-stone-700 bg-stone-50 font-bold"
                      >
                        <Globe className="w-3 h-3 mr-1" />
                        {recipeOfTheDay.strArea}
                      </Badge>
                    </div>

                    <h3 className="text-2xl md:text-5xl font-bold text-stone-900 mb-4 group-hover:text-orange-600 transition-colors leading-tight">
                      {recipeOfTheDay.strMeal}
                    </h3>

                    <p className="text-stone-600 mb-5 line-clamp-3 font-light text-sm md:text-lg">
                      {recipeOfTheDay.strInstructions?.substring(0, 200)}...
                    </p>

                    {recipeOfTheDay.strTags && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {recipeOfTheDay.strTags
                          .split(",")
                          .slice(0, 3)
                          .map((tag, i) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="bg-stone-100 text-stone-600 border border-stone-200 font-mono text-xs uppercase"
                            >
                              {tag.trim()}
                            </Badge>
                          ))}
                      </div>
                    )}

                    <Button className="w-fit bg-orange-600 hover:bg-orange-700 text-white font-bold border-2 border-orange-700 px-6 py-5">
                      Start Cooking <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Browse by Categories */}
        <section className="mb-16 md:mb-24">
          <div className="mb-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100">
                <ChefHat className="h-5 w-5 md:h-7 md:w-7 text-orange-600" />
              </div>

              <div>
                <h2 className="text-xl md:text-5xl font-bold text-stone-900 leading-none">
                  Browse by Category
                </h2>

                <p className="mt-2 text-base md:text-lg font-light text-stone-600">
                  Find recipes that match your mood
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category) => (
              <Link
                key={category.strCategory}
                href={`/recipes/category/${category.strCategory.toLowerCase()}`}
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-stone-200 hover:border-orange-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group cursor-pointer">
                  {(() => {
                    const Icon = getCategoryIcon(category.strCategory);

                    return (
                      <div className="mb-4 flex justify-center">
                        <Icon className="h-10 w-10 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    );
                  })()}
                  <h3 className="font-bold text-stone-900 group-hover:text-orange-600 transition-colors text-sm">
                    {category.strCategory}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Browse by Cuisine */}
        <section className="pb-12">
          <div className="mb-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100">
                <Globe className="h-6 w-6 md:h-7 md:w-7 text-orange-600" />
              </div>

              <div>
                <h2 className="text-2xl md:text-5xl font-bold text-stone-900 leading-none">
                  Explore World Cuisines
                </h2>

                <p className="mt-2 text-lg font-light text-stone-600">
                  Travel the globe through food
                </p>
              </div>
            </div>
          </div>

          {/* Mobile - First 8 cuisines */}
          <CuisineGrid areas={areas} />
        </section>
      </div>
    </div>
  );
}
