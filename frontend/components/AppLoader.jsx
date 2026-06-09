"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function AppLoader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-stone-50">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-orange-100 blur-2xl animate-pulse" />

            <div className="relative flex h-28 w-28 items-center justify-center">
              <Image
                src="/logo1.png"
                alt="Cooksy"
                width={80}
                height={80}
                priority
              />
            </div>
          </div>

          {/* Brand */}
          <h1
            className="mt-6 text-5xl font-bold tracking-tight text-stone-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Cooksy
          </h1>

          <p className="mt-2 text-sm tracking-wide text-stone-500">
            AI-Powered Cooking Experience
          </p>

          {/* Progress */}
          <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-stone-200">
            <div className="h-full rounded-full bg-orange-600 animate-slow-fill" />
          </div>
        </div>
      </div>
    );
  }

  return children;
}
