"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  BadgePercent,
  Layers,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { COMPANY } from "@/data/company";

export default function AboutPage() {
  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/supply-fitout.png"
            alt="Starlam interior fit-out decorative laminates"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              ABOUT US
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              A Reliable Partner in <br />
              Decorative Laminates
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Starlam Building Materials Trading LLC is a UAE-based supplier of 0.8mm decorative laminates and HPL, serving the interior fit-out, joinery and furniture industry with quality products, wide variety, competitive pricing and reliable service.
            </p>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY: Built on Experience, Driven by Trust */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
            OUR STORY
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-slate-900 tracking-tight">
            Built on Experience, Driven by Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Description */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Starlam was established in 2024 with a clear vision — to provide a wide variety of decorative laminates and HPL in the UAE with the right balance of quality, design, pricing and value.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              With over 20 years of industry experience from our founders, we understand the needs of contractors, carpenters, designers and manufacturers. Our focus is on building long-term relationships by offering consistent quality, competitive pricing and reliable supply.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you are executing commercial fit-outs or residential joinery in Dubai or across the UAE, our team is ready to support your schedule.
            </p>

            <div className="pt-2">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-6 py-3.5 rounded-xl shadow-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Partner With Us on WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Center: Actual Project/Showroom Photo */}
          <div className="lg:col-span-4">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="/images/supply-furniture.png"
                alt="Starlam decorative laminates in furniture and joinery"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071e3d]/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-semibold">
                  0.8mm Decorative Laminates & HPL in Dubai
                </span>
              </div>
            </div>
          </div>

          {/* Right: Stat Cards */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-[#f0f6fc] border border-slate-200 p-6 rounded-2xl">
              <div className="text-3xl font-extrabold text-[#071e3d] font-mono">
                2024
              </div>
              <div className="text-xs font-bold text-slate-900 mt-1">
                Year of Establishment
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Focused on speed & reliability
              </p>
            </div>

            <div className="bg-[#f0f6fc] border border-slate-200 p-6 rounded-2xl">
              <div className="text-3xl font-extrabold text-[#0266c8] font-mono">
                20+ Years
              </div>
              <div className="text-xs font-bold text-slate-900 mt-1">
                Industry Experience
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Founders&apos; joinery & laminate expertise
              </p>
            </div>

            <div className="bg-[#f0f6fc] border border-slate-200 p-6 rounded-2xl">
              <div className="text-3xl font-extrabold text-[#071e3d] font-mono">
                UAE
              </div>
              <div className="text-xs font-bold text-slate-900 mt-1">
                Based in Dubai
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Supplying across all 7 emirates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH (Quality + Variety + Pricing + Reliability) */}
      <section className="bg-[#f8fafc] py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
              OUR APPROACH
            </span>
            <h2 className="text-3xl font-bold font-serif-heading text-slate-900">
              Quality, Variety, Pricing & Reliability
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Consistent Quality
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Dependable 0.8mm decorative laminates and HPL suited for furniture, joinery and interior fit-outs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Wide Variety
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Modern designs across woodgrains, marbles, solid colours, fabric textures and special finishes.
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
                Fair, competitive trade rates designed to help contractors, carpenters and dealers win projects.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Reliable Supply
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Consistent Dubai stock and dependable delivery across the UAE to keep your projects moving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071e3d] text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold font-serif-heading">
              Ready to Discuss Your Project Requirements?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Message our Dubai sales team on WhatsApp or view our contact details & location map.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              href="/contact"
              className="bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-xl transition-colors"
            >
              Contact & Location
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
