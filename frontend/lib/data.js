import {
  Camera,
  BookOpen,
  ChefHat,
  Search,
  Beef,
  Drumstick,
  CakeSlice,
  UtensilsCrossed,
  CookingPot,
  Fish,
  Salad,
  Leaf,
  Carrot,
  EggFried,
  Soup,
  Globe,
  Pizza,
  Landmark,
  Trees,
  Mountain,
  Palmtree,
} from "lucide-react";

export const SITE_STATS = [
  { label: "Free Scans", val: "10/mo" },
  { label: "Recipes Generated", val: "1M+" },
  { label: "Cost to Start", val: "$0" },
  { label: "App Store Rating", val: "4.9" },
];

export const FEATURES = [
  {
    title: "Scan Your Pantry",
    description:
      "Photo recognition that actually works. Know what you have instantly.",
    icon: Camera,
    limit: "10 scans/mo free",
  },
  {
    title: "AI Chef Suggestions",
    description:
      "Turn random ingredients into a gourmet meal. Zero food waste.",
    icon: ChefHat,
    limit: "5 meals/mo free",
  },
  {
    title: "Search Any Dish",
    description:
      "Find any recipe instantly. Filter by cuisine, time, or dietary needs.",
    icon: Search,
    limit: "Unlimited searches",
  },
  {
    title: "Digital Cookbook",
    description: "Save your favorites. Export as PDF. Share with family.",
    icon: BookOpen,
    limit: "3 saves/mo free",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Scan",
    desc: "Point camera at fridge. AI identifies ingredients.",
  },
  {
    step: "02",
    title: "Select",
    desc: "Choose a generated recipe based on your mood.",
  },
  {
    step: "03",
    title: "Savor",
    desc: "Follow simple steps. Eat delicious food.",
  },
];

/* -------------------------------------------------------------------------- */
/*                               CATEGORY ICONS                               */
/* -------------------------------------------------------------------------- */

export function getCategoryIcon(category) {
  const iconMap = {
    Beef,
    Chicken: Drumstick,
    Dessert: CakeSlice,
    Lamb: Drumstick,
    Miscellaneous: UtensilsCrossed,
    Pasta: CookingPot,
    Pork: Beef,
    Seafood: Fish,
    Side: Salad,
    Starter: Soup,
    Vegan: Leaf,
    Vegetarian: Carrot,
    Breakfast: EggFried,
    Goat: Beef,
  };

  return iconMap[category] || UtensilsCrossed;
}

/* -------------------------------------------------------------------------- */
/*                               CUISINE ICONS                                */
/* -------------------------------------------------------------------------- */

export function getCountryIcon(country) {
  const iconMap = {
    American: Landmark,
    British: Landmark,
    Canadian: Trees,
    Chinese: Soup,
    Croatian: Globe,
    Dutch: Trees,
    Egyptian: Landmark,
    Filipino: Palmtree,
    French: Pizza,
    Greek: Landmark,
    Indian: ChefHat,
    Irish: Trees,
    Italian: Pizza,
    Jamaican: Palmtree,
    Japanese: Soup,
    Kenyan: Trees,
    Malaysian: Palmtree,
    Mexican: UtensilsCrossed,
    Moroccan: Landmark,
    Polish: Globe,
    Portuguese: Globe,
    Russian: Mountain,
    Spanish: Pizza,
    Thai: Soup,
    Tunisian: Landmark,
    Turkish: Landmark,
    Ukrainian: Globe,
    Vietnamese: Soup,
    Algerian: Landmark,
    Argentinian: Beef,
    Australian: Trees,
    Norwegian: Mountain,
    "Saudi Arabian": Landmark,
    Slovakian: Mountain,
    Syrian: Landmark,
    Uruguayan: Beef,
    Venezuelan: Globe,
  };

  return iconMap[country] || Globe;
}
