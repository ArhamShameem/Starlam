"use client";

import React, { useState } from "react";
import { X, Check, Plus, MessageCircle, CheckCircle2, ExternalLink } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { buildWhatsAppLink } from "@/data/company";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, sampleItems, addSample, removeSample } = useApp();
  const [isZoomed, setIsZoomed] = useState(false);

  if (!quickViewProduct) return null;

  const isSampleSelected = sampleItems.some((item) => item.id === quickViewProduct.id);

  const handleSampleToggle = () => {
    if (isSampleSelected) {
      removeSample(quickViewProduct.id);
    } else {
      addSample(quickViewProduct);
    }
  };

  const whatsappProductUrl = buildWhatsAppLink(
    `Hello Starlam! I would like pricing and availability for ${quickViewProduct.code} - ${quickViewProduct.name} (${quickViewProduct.category}, ${quickViewProduct.finish}, 0.8mm, 1220x2440mm).`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        {/* Backdrop */}
        <div
          onClick={closeQuickView}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        />

        {/* Modal Window */}
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-3xl border border-slate-200">
          {/* Close button */}
          <button
            onClick={closeQuickView}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white text-slate-500 hover:text-slate-900 rounded-full shadow-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image & Zoom Area */}
            <div className="relative bg-slate-100 flex flex-col justify-between overflow-hidden">
              <div
                className={`relative aspect-square cursor-crosshair overflow-hidden ${
                  isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <img
                  src={quickViewProduct.image}
                  alt={`${quickViewProduct.code} ${quickViewProduct.name}`}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    isZoomed ? "scale-175" : "scale-100"
                  }`}
                />
                <div className="absolute bottom-3 left-3 bg-slate-900/70 text-white text-[11px] px-2.5 py-1 rounded-full backdrop-blur-xs">
                  {isZoomed ? "Click to reset" : "Click image to zoom"}
                </div>
              </div>

              {/* Stock Indicator */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Decorative Laminate / HPL
                </span>
                <span className="text-slate-500 font-mono">
                  0.8mm • 4 x 8 ft
                </span>
              </div>
            </div>

            {/* Specifications & CTA Details */}
            <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                {/* Code & Category Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#0266c8]/10 text-[#0266c8] text-xs font-mono font-bold px-2.5 py-1 rounded-md">
                    {quickViewProduct.code}
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-md">
                    {quickViewProduct.category}
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-md">
                    {quickViewProduct.finish} Finish
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-serif-heading text-slate-900">
                  {quickViewProduct.name}
                </h3>

                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Technical Specifications Table */}
                <div className="mt-5 border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs sm:text-sm">
                  <div className="flex items-center justify-between p-2.5 bg-slate-50">
                    <span className="text-slate-500">Sheet Size</span>
                    <span className="font-semibold text-slate-900 font-mono">
                      {quickViewProduct.sheetSize}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5">
                    <span className="text-slate-500">Thickness</span>
                    <span className="font-semibold text-slate-900">
                      0.8mm
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-slate-50">
                    <span className="text-slate-500">Surface Finish</span>
                    <span className="font-semibold text-slate-900">
                      {quickViewProduct.finish}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5">
                    <span className="text-slate-500">Product Type</span>
                    <span className="font-semibold text-slate-900">
                      Decorative Laminate (HPL)
                    </span>
                  </div>
                </div>

                {/* Key Features */}
                <div className="mt-4">
                  <div className="text-[11px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                    Highlights
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                    {quickViewProduct.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Applications */}
                <div className="mt-4">
                  <div className="text-[11px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
                    Suitable For
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProduct.recommendedApplications.map((app, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-700 text-xs px-2.5 py-0.5 rounded-full"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSampleToggle}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all border ${
                    isSampleSelected
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                      : "bg-white text-slate-800 border-slate-300 hover:border-[#0266c8] hover:text-[#0266c8]"
                  }`}
                >
                  {isSampleSelected ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Added to Samples</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Request Sample</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
