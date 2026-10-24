"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  BookOpen,
  FileText,
  CheckCircle2,
  ArrowRight,
  Layers,
  Sparkles,
  ShieldCheck,
  Eye,
  FileCheck
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { useApp } from "@/context/AppContext";

export default function CataloguePage() {
  const { setIsSampleDrawerOpen, openQuoteModal } = useApp();
  const [downloading, setDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadComplete(true);
    }, 1200);
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1600&q=80"
            alt="Catalogue book cover"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              DIGITAL E-CATALOGUE
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              Explore Our <br />
              Complete Collection
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Download the official Starlam Decorative Laminates & HPL specification manual. Includes all 129+ design codes, tactile finishes, dimensional standards, and installation specifications.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="bg-[#0266c8] hover:bg-[#0256a8] text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-md flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>
                  {downloading
                    ? "Generating PDF Document..."
                    : downloadComplete
                    ? "Download Started ✓"
                    : "Download PDF Catalogue (18.4 MB)"}
                </span>
              </button>

              <button
                onClick={() => setIsSampleDrawerOpen(true)}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl transition-colors backdrop-blur-xs"
              >
                Request Physical Swatch Binder
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Catalogue Preview & Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
            COLLECTION VOL. 2025/2026
          </span>
          <h2 className="text-3xl font-bold font-serif-heading text-slate-900">
            What&apos;s Inside the Catalogue
          </h2>
          <p className="text-xs text-slate-500">
            Engineered specifically for architects, joinery draftsmen, and fit-out cost estimators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Section 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              Woodgrains & Natural Veneers
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              32 synchronized pores and crown-cut grain patterns replicating natural oak, American walnut, smoked oak, and Burmese teak.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Matte & Suede sheen finishes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                4x8 ft (1220x2440mm) sheets
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              Marbles, Stones & Concrete
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              High-definition Calacatta, Pietra Grey, Nero Marquina, and industrial poured concrete textures for statement walls and counters.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                High-Gloss & Textured tactile
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Non-porous & stain impervious
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              Solids, Linen & Metallics
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Velvet touch solids in contemporary palettes, 3D woven tactile fabrics for wardrobes, and brushed bronze/gold sheets.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Anti-fingerprint nano surface
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Post-forming curved applications
              </li>
            </ul>
          </div>
        </div>

        {/* Technical Data Overview */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold font-serif-heading text-slate-900">
                Technical Specifications Summary
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Standard technical parameters compliant with European EN 438-3 standards.
              </p>
            </div>
            <button
              onClick={() => openQuoteModal(null)}
              className="bg-[#0266c8] hover:bg-[#0b345f] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors shrink-0"
            >
              Request Test Certificates
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold mb-1">Standard Sheet Size</div>
              <div className="text-slate-900 font-bold font-mono text-sm">1220 x 2440 mm</div>
              <div className="text-[11px] text-slate-500 mt-1">(4 x 8 feet)</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold mb-1">Standard Thickness</div>
              <div className="text-slate-900 font-bold font-mono text-sm">0.8 mm & 1.0 mm</div>
              <div className="text-[11px] text-slate-500 mt-1">1.2 mm & Compact options</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold mb-1">Density & Core</div>
              <div className="text-slate-900 font-bold font-mono text-sm">≥ 1.35 g/cm³</div>
              <div className="text-[11px] text-slate-500 mt-1">Phenolic resin bonded kraft</div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold mb-1">Thermal Resistance</div>
              <div className="text-slate-900 font-bold font-mono text-sm">Up to 180°C</div>
              <div className="text-[11px] text-slate-500 mt-1">Dry heat test compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fast Quote */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071e3d] text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold font-serif-heading">
              Need Hardcover Swatch Binders for Your Architecture Firm?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              We supply architectural practices, interior consultants, and contractor libraries with full physical swatch boxes delivered anywhere in the UAE.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsSampleDrawerOpen(true)}
              className="bg-white hover:bg-slate-100 text-[#071e3d] px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              Order Swatch Binder
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
