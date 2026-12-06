"use client";

import React from "react";
import {
  Sparkles,
  ShieldCheck,
  BadgePercent,
  Truck,
  Check,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { COMPANY } from "@/data/company";

export default function WhyStarlamPage() {
  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/supply-designers.png"
            alt="Decorative laminate swatches and design studio"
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
              At Starlam, we combine consistent quality, wide design variety, competitive pricing and reliable service to help you deliver modern interiors on time and on budget.
            </p>
          </div>
        </div>
      </section>

      {/* 2. 4 Core Pillars (Quality + Variety + Pricing + Reliability) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Consistent Quality
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Reliable 0.8mm decorative laminates and HPL suited for furniture, joinery and modern interior fit-outs.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Wide Design Variety
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              A curated range of woodgrains, marbles, solid colours, fabric textures and special finishes across multiple tones.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <BadgePercent className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Competitive Pricing
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Practical pricing structured for regular trade orders, joinery workshops, retail traders and large projects.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              Reliable Service
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dedicated support from enquiry and sample comparison through to UAE delivery.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR ADVANTAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f8fafc] border border-slate-200 rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="/images/hero-homepage.png"
                  alt="Starlam commercial interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
                  OUR ADVANTAGE
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-slate-900 mt-1">
                  Reliable Partner for Your Projects
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We understand the needs of contractors, carpenters, designers and manufacturers, and offer the right balance of quality, variety, competitive pricing and dependable availability.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0266c8] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    Consistent quality and finish in 0.8mm thickness
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0266c8] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    Competitive trade and contractor pricing
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0266c8] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    Dependable delivery across the UAE
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="text-3xl font-extrabold text-[#071e3d] font-mono">
                    0.8mm
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">
                    Standard Thickness
                  </div>
                  <p className="text-[11px] text-slate-500">
                    1220 x 2440 mm (4 x 8 ft) sheets
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="text-3xl font-extrabold text-[#0266c8] font-mono">
                    UAE Wide
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">
                    Reliable Delivery
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Supplying projects & trade customers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LET'S WORK TOGETHER BANNER (WhatsApp CTA) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/app-commercial-spaces.png"
            alt="Commercial cafe interior"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              LET&apos;S WORK TOGETHER
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading leading-tight">
              Create Better Spaces with Starlam
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Message us directly on WhatsApp for design recommendations, pricing, sample requests or stock availability for your residential or commercial requirements.
            </p>
            <div className="pt-2">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-7 py-4 rounded-xl transition-colors shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp ({COMPANY.whatsapp})</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
