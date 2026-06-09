"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CuisineGrid({ areas }) {
  const [showAll, setShowAll] = useState(false);

  const displayedAreas = showAll ? areas : areas.slice(0, 8);

  return (
    <>
      {/* Mobile */}
      <div className="grid grid-cols-2 gap-4 md:hidden">
        {displayedAreas.map((area, index) => (
          <Link
            key={`${area.strArea}-${index}`}
            href={`/recipes/cuisine/${area.strArea
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3 border border-stone-200 hover:border-orange-500 hover:shadow-lg transition-all duration-300 group cursor-pointer">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-stone-900 group-hover:text-orange-600 transition-colors">
                  {area.strArea}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Button
        variant="outline"
        className="w-full mt-4 md:hidden"
        onClick={() => setShowAll(!showAll)}
      >
        {showAll ? "Show Less" : "View More Cuisines"}
      </Button>

      {/* Desktop - unchanged */}
      <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-6 gap-4">
        {areas.map((area, index) => (
          <Link
            key={`${area.strArea}-${index}`}
            href={`/recipes/cuisine/${area.strArea
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-stone-200 hover:border-orange-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-stone-900 group-hover:text-orange-600 transition-colors">
                  {area.strArea}
                </span>

                <ArrowRight className="h-4 w-4 text-orange-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}