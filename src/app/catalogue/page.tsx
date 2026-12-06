"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Layers,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  PackageCheck
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { useApp } from "@/context/AppContext";

export default function CataloguePage() {
  const { setIsSampleDrawerOpen } = useApp();

  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/supply-designers.png"
            alt="Decorative laminate catalogue and sample folder"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              COLLECTION OVERVIEW
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              Explore Our <br />
              Decorative Laminates
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Browse our 0.8mm decorative laminates and high-pressure laminates (HPL) overview. Contact our team on WhatsApp to request our complete physical sample folder or digital shade card.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Request Full Catalogue on WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsSampleDrawerOpen(true)}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider px-5 py-4 rounded-xl transition-colors backdrop-blur-xs flex items-center gap-2"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Request Sample</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Collection Categories & Technical Specifications Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
            DECORATIVE LAMINATES & HPL
          </span>
          <h2 className="text-3xl font-bold font-serif-heading text-slate-900">
            Collections & Finishes
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Curated designs for furniture makers, joinery workshops, and interior fit-out projects across the UAE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              Woodgrains
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Natural oak, walnut, smoked oak, and warm timber patterns suited for doors, wardrobes, living rooms, and office joinery.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Matte & Suede finishes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                0.8mm • 1220 x 2440 mm (4 x 8 ft)
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              Stone & Marble
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Calacatta White, Pietra Grey, Grey Marble, and stone-inspired surfaces for reception counters, kitchens, and feature walls.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Gloss & Matte finishes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                0.8mm • 1220 x 2440 mm (4 x 8 ft)
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              Solids, Fabrics & Metallics
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Crisp whites, contemporary charcoal & neutrals, tactile linen weaves, and warm bronze metallic decorative laminates.
            </p>
            <ul className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Matte, Suede & Textured options
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                0.8mm • 1220 x 2440 mm (4 x 8 ft)
              </li>
            </ul>
          </div>
        </div>

        {/* Technical Specifications Summary (Updated to 0.8mm & clean verified facts) */}
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold font-serif-heading text-slate-900">
                Technical Specifications Summary
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Standard sheet specifications for Starlam decorative laminates & HPL.
              </p>
            </div>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-colors shrink-0 inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold text-xs mb-1">Product Category</div>
              <div className="text-slate-900 font-bold text-base">Decorative Laminates / HPL</div>
              <div className="text-xs text-slate-500 mt-1">High-pressure decorative sheets</div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold text-xs mb-1">Standard Sheet Size</div>
              <div className="text-slate-900 font-bold font-mono text-base">1220 x 2440 mm</div>
              <div className="text-xs text-slate-500 mt-1">(4 x 8 feet)</div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold text-xs mb-1">Standard Thickness</div>
              <div className="text-slate-900 font-bold font-mono text-base">0.8 mm</div>
              <div className="text-xs text-slate-500 mt-1">Standard interior joinery grade</div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="text-slate-400 font-semibold text-xs mb-1">Available Finishes</div>
              <div className="text-slate-900 font-bold text-base">Matte, Gloss, Suede & Textured</div>
              <div className="text-xs text-slate-500 mt-1">Wide range of designs</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Request Sample / Binder CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071e3d] text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold font-serif-heading">
              Want to View Physical Samples in Your Studio or Workshop?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Compare finishes and shades in person before ordering. Select designs online or request physical swatches directly via WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setIsSampleDrawerOpen(true)}
              className="bg-white hover:bg-slate-100 text-[#071e3d] px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              Request Sample
            </button>
            <Link
              href="/products"
              className="bg-white/10 hover:bg-white/20 text-white px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Browse Designs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
