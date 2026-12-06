"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  RotateCcw,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { COMPANY } from "@/data/company";
import ProductCard from "@/components/ProductCard";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const initialSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "All");
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedFinish, setSelectedFinish] = useState<string>("All");
  const [selectedColor, setSelectedColor] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("popular");

  // Filtering logic (all products are 0.8mm thickness)
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedFinish !== "All" && product.finish !== selectedFinish) {
        return false;
      }
      if (selectedColor !== "All" && product.colorFamily !== selectedColor) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.code.toLowerCase().includes(q) ||
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.finish.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "code-asc") return a.code.localeCompare(b.code);
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "popular") return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      return 0;
    });
  }, [selectedCategory, selectedFinish, selectedColor, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSelectedFinish("All");
    setSelectedColor("All");
    setSortBy("popular");
  };

  const hasActiveFilters =
    selectedCategory !== "All" ||
    searchQuery.trim() !== "" ||
    selectedFinish !== "All" ||
    selectedColor !== "All";

  return (
    <div className="bg-slate-50 min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Hero */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
              DECORATIVE LAMINATES & HPL (0.8MM)
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-serif-heading text-slate-900 tracking-tight">
              Selected Laminate Highlights
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Explore a curated selection from our 0.8mm decorative laminates and HPL across woodgrains, stone & marble, solid colours, fabric textures and metallic finishes. Message us on WhatsApp to view the full physical folder.
            </p>
          </div>

          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-sm transition-colors shrink-0"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Ask Full Range on WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Category Selector Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(isSelected ? "All" : cat.name)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-[#071e3d] text-white border-[#071e3d] shadow-md"
                    : "bg-white text-slate-800 border-slate-200 hover:border-[#0266c8]/40 hover:bg-slate-50 shadow-2xs"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold block truncate">
                    {cat.name}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    0.8mm
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Filter Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Box */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search designs, colours or codes..."
                className="w-full pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Finish Dropdown */}
            <div className="md:col-span-2">
              <select
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
              >
                <option value="All">All Finishes</option>
                <option value="Matte">Matte</option>
                <option value="Gloss">Gloss</option>
                <option value="Suede">Suede</option>
                <option value="Textured">Textured</option>
              </select>
            </div>

            {/* Thickness Badge (0.8mm Standard) */}
            <div className="md:col-span-2">
              <div className="w-full px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-700 font-semibold text-center">
                Thickness: 0.8mm
              </div>
            </div>

            {/* Colour Dropdown */}
            <div className="md:col-span-2">
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
              >
                <option value="All">All Colours</option>
                <option value="Brown">Brown & Wood</option>
                <option value="White">White & Cream</option>
                <option value="Grey">Grey & Stone</option>
                <option value="Metallic">Bronze & Gold</option>
                <option value="Warm Neutral">Warm Neutral</option>
              </select>
            </div>

            {/* Sort by Dropdown */}
            <div className="md:col-span-1">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-2 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
              >
                <option value="popular">Popular</option>
                <option value="code-asc">Code</option>
                <option value="name-asc">Name</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
            <div className="text-slate-500 font-medium">
              Showing{" "}
              <span className="font-bold text-slate-900">
                {filteredProducts.length}
              </span>{" "}
              selected preview designs (0.8mm • 1220 x 2440 mm)
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-[#0266c8] hover:text-[#0b345f] font-semibold flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset all filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
            <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              No matching laminates found
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try adjusting your search criteria or contact us on WhatsApp to check our full design collection.
            </p>
            <button
              onClick={resetFilters}
              className="bg-[#0266c8] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#0b345f] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading designs...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
