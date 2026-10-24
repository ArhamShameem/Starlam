"use client";

import React from "react";
import { ArrowRight, Plus, Check, Eye } from "lucide-react";
import { Product } from "@/data/products";
import { useApp } from "@/context/AppContext";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { sampleItems, addSample, removeSample, openQuickView } = useApp();

  const isSampleSelected = sampleItems.some((item) => item.id === product.id);

  const toggleSample = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSampleSelected) {
      removeSample(product.id);
    } else {
      addSample(product);
    }
  };

  return (
    <div
      onClick={() => openQuickView(product)}
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#0266c8]/40 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      {/* Texture Swatch Image */}
      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
        <img
          src={product.image}
          alt={`${product.code} ${product.name} laminate`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Hover Quick View Badge */}
        <div className="absolute inset-0 bg-[#071e3d]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-xs">
          <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5 text-[#0266c8]" />
            Inspect Swatch
          </span>
        </div>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="bg-white/95 backdrop-blur-xs text-[#071e3d] text-[11px] font-mono font-bold px-2 py-0.5 rounded shadow-xs border border-slate-200/50">
            {product.code}
          </span>
          {product.featured && (
            <span className="bg-[#0266c8] text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-xs">
              Popular
            </span>
          )}
        </div>

        {/* Quick Sample Add Button */}
        <button
          onClick={toggleSample}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md ${
            isSampleSelected
              ? "bg-emerald-600 text-white hover:bg-emerald-700"
              : "bg-white/90 text-slate-700 hover:bg-[#0266c8] hover:text-white"
          }`}
          title={isSampleSelected ? "In Sample Kit (Click to remove)" : "Add to Sample Kit"}
          aria-label="Add to Sample Kit"
        >
          {isSampleSelected ? (
            <Check className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Details Box */}
      <div className="p-4 flex items-center justify-between gap-3 bg-white border-t border-slate-100">
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0266c8] transition-colors truncate">
            {product.name}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 truncate">
            {product.category} | {product.finish}
          </p>
          {!compact && (
            <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-400">
              <span>{product.thickness.join(", ")}</span>
              <span>•</span>
              <span>4x8 ft</span>
            </div>
          )}
        </div>

        {/* Circular Arrow Button */}
        <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-[#0266c8] group-hover:bg-[#0266c8] group-hover:text-white transition-all shrink-0">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
