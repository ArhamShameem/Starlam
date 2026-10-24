"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Award,
  Layers,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Truck,
  HeartHandshake,
  Check
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function WhyStarlamPage() {
  const { openQuoteModal, setIsSampleDrawerOpen } = useApp();

  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80"
            alt="Laminate swatches flatlay"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              WHY STARLAM
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              More Than Just <br />
              Laminates
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              At Starlam, we combine premium products, practical solutions and dependable service to help you create spaces that are stylish, durable and functional.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 4 Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Wide Design Selection
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A curated range of woodgrains, marbles, solid colours, textures and special finishes designed to harmonize with contemporary Dubai trends.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Premium Quality
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Durable and reliable high pressure laminates suitable for modern interior requirements, tested for scratch, impact and thermal resistance.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Practical Solutions
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Multiple finishes, thickness options (0.8mm, 1.0mm, 1.2mm, Compact) and expert technical guidance for the right application.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Dependable Service
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dedicated support from enquiry to delivery, for regular orders and project requirements with fast response times.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR ADVANTAGE: Reliable Partner for Your Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f8fafc] border border-slate-200 rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80"
                  alt="Starlam commercial fit out"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right: Advantage Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
                  OUR ADVANTAGE
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-slate-900 mt-1">
                  Reliable Partner for Your Projects
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                We understand the needs of contractors, carpenters, designers and manufacturers, and offer a balance of quality, variety and value. Our goal is to build long-term relationships by consistently delivering the right products, on time, with reliable support.
              </p>

              {/* Checkmarks */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0266c8] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    Consistent quality and finish across multiple batches
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0266c8] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    Competitive trade and contractor wholesale pricing
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0266c8] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    Prompt, tracked delivery across all seven Emirates
                  </span>
                </div>
              </div>

              {/* Two Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="text-3xl font-extrabold text-[#071e3d] font-mono">
                    129+
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">
                    Designs in Stock
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Wide range of colours & finishes
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="text-3xl font-extrabold text-[#0266c8] font-mono">
                    UAE Wide
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">
                    Fast Delivery
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Supplying to projects & trade customers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LET'S WORK TOGETHER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80"
            alt="Boardroom"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              LET&apos;S WORK TOGETHER
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading leading-tight">
              Create Better Spaces with Starlam
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore our collection or get in touch for tailored recommendations for your residential, commercial or project requirements.
            </p>
            <div className="pt-2">
              <button
                onClick={() => openQuoteModal(null)}
                className="bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors shadow-md flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 text-[#0266c8]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
