"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  Users,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Building,
  Award,
  Calendar,
  Sparkles
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { useApp } from "@/context/AppContext";

export default function AboutPage() {
  const { openQuoteModal, setIsSampleDrawerOpen } = useApp();

  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
            alt="Corporate modern Dubai building"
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
              Starlam Building Materials Trading LLC is a UAE-based supplier of premium decorative laminates and HPL, serving the interior fit-out, joinery and furniture industry with quality products and dependable service.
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
            <p className="text-sm text-slate-600 leading-relaxed">
              Starlam was established in 2024 with a clear vision — to provide a wide range of decorative laminates in the UAE with the right balance of quality, design and value.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              With over 20 years of industry experience from our founders, we understand the needs of contractors, carpenters, designers and manufacturers. Our focus is on building long-term relationships by offering consistent quality, competitive pricing and reliable supply.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether you are executing a landmark hospitality tower in Dubai, fit-outs in Abu Dhabi, or bespoke residential joinery in Sharjah, our strategically situated logistics hub provides seamless supply with zero downtime.
            </p>

            <div className="pt-2">
              <button
                onClick={() => openQuoteModal(null)}
                className="bg-[#0266c8] hover:bg-[#0b345f] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg shadow-sm transition-colors flex items-center gap-2"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center: Modern Warehouse Facility Photo */}
          <div className="lg:col-span-4">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
                alt="Starlam modern warehouse with stacked decorative laminate pallets"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071e3d]/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-semibold">
                  Warehouse & Ready Stock in Dubai
                </span>
              </div>
            </div>
          </div>

          {/* Right: Stat Cards (2024, 20+ Years, UAE) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-[#f0f6fc] border border-slate-200 p-6 rounded-2xl">
              <div className="text-3xl font-extrabold text-[#071e3d] font-mono">
                2024
              </div>
              <div className="text-xs font-bold text-slate-900 mt-1">
                Year of Establishment
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Modern enterprise built for speed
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
                Supplying projects across all 7 emirates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH */}
      <section className="bg-[#f8fafc] py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
              OUR APPROACH
            </span>
            <h2 className="text-3xl font-bold font-serif-heading text-slate-900">
              The Pillars of Our Service
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Quality Products */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Quality Products
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                A wide range of modern designs, finishes and textures engineered for high resistance against abrasions, stains, and moisture.
              </p>
            </div>

            {/* 2. Reliable Supply */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Reliable Supply
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consistent ready inventory in Dubai and timely delivery across the UAE so your carpentry line never pauses.
              </p>
            </div>

            {/* 3. Customer Focus */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Customer Focus
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Understanding your needs, project deadlines, and providing the right technical and aesthetic solutions.
              </p>
            </div>

            {/* 4. Long-Term Partnerships */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                Long-Term Partnerships
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Growing together with our clients and suppliers through fair commercial trade terms and transparent support.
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
              Get in touch with our Dubai sales team or visit our showroom to experience our complete laminate range in person.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors"
            >
              Contact Sales Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
