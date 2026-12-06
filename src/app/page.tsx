"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Layers,
  ShieldCheck,
  Truck,
  PackageCheck,
  BadgePercent,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/data/products";
import { APPLICATIONS } from "@/data/applications";
import { WHO_WE_SUPPLY, COMPANY } from "@/data/company";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const { setIsSampleDrawerOpen, setIsReferenceModalOpen } = useApp();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const popularProducts = PRODUCTS.filter((p) => p.isPopular);

  const filteredPopular =
    activeFilter === "All"
      ? popularProducts
      : popularProducts.filter((p) => p.category.includes(activeFilter));

  return (
    <div className="space-y-16 lg:space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#071e3d] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[640px] items-center gap-8 py-12 lg:py-0">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 z-10 pr-0 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[#38bdf8] text-xs font-semibold tracking-wider uppercase border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-ping" />
                DECORATIVE LAMINATES & HPL
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif-heading tracking-tight leading-[1.15] text-white">
                Surfaces for <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-sky-300">
                  Modern Spaces
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
                A wide range of 0.8mm decorative laminates and HPL for furniture, joinery and interior fit-out requirements across the UAE — delivering quality, variety, competitive pricing and reliability.
              </p>

              {/* Action Buttons: Explore Collection + Big WhatsApp CTA */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/products"
                  className="bg-[#0266c8] hover:bg-[#0256a8] text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-xl shadow-lg shadow-[#0266c8]/25 transition-all duration-200 flex items-center gap-2 group"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-lg shadow-emerald-600/25 transition-all duration-200 flex items-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Core Strengths */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">0.8mm</span>
                  <span className="text-slate-400">Decorative Laminates / HPL</span>
                </div>
                <span className="text-white/20">•</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">Dubai</span>
                  <span className="text-slate-400">Ready Stock</span>
                </div>
                <span className="text-white/20">•</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">Samples</span>
                  <span className="text-slate-400">Available on Request</span>
                </div>
              </div>
            </div>

            {/* Right Visual Image Column */}
            <div className="lg:col-span-5 relative h-full flex items-center justify-end">
              <div className="relative w-full aspect-4/3 lg:aspect-auto lg:h-[540px] rounded-2xl overflow-hidden shadow-2xl border border-white/15">
                <img
                  src="/images/hero-homepage.png"
                  alt="Starlam modern interior decorative laminates and HPL"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071e3d]/80 via-transparent to-transparent lg:hidden" />

                {/* Vertical Decorative Ribbon */}
                <div className="hidden xl:flex absolute top-0 right-0 h-full w-14 bg-[#071e3d]/90 backdrop-blur-xs border-l border-white/10 items-center justify-center">
                  <span className="transform rotate-90 text-[10px] tracking-[0.25em] font-bold text-slate-300 uppercase whitespace-nowrap">
                    LAMINATES THAT BRING IDEAS TO LIFE
                  </span>
                </div>

                {/* Overlaid highlight card (anti-scratch removed per instructions) */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:left-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-xl border border-white/40 text-slate-900 max-w-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-lg bg-[#0266c8]/10 text-[#0266c8] flex items-center justify-center shrink-0">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        Decorative Laminates & HPL
                      </div>
                      <div className="text-[11px] text-slate-500">
                        1220 x 2440 mm • 0.8mm Thickness
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPS BAR (Quality + Variety + Pricing + Reliability) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 lg:-mt-14 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 lg:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {/* 1. Quality */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 sm:px-4 first:px-0">
              <div className="p-3 rounded-xl bg-[#eef5fb] text-[#0266c8] shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Consistent Quality</h3>
                <p className="text-xs text-slate-500 mt-0.5">0.8mm Decorative Laminates</p>
                <p className="text-[11px] text-slate-400 mt-1">Built for lasting interiors</p>
              </div>
            </div>

            {/* 2. Variety */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 sm:px-4">
              <div className="p-3 rounded-xl bg-[#eef5fb] text-[#0266c8] shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Wide Variety</h3>
                <p className="text-xs text-slate-500 mt-0.5">Multiple textures & finishes</p>
                <p className="text-[11px] text-slate-400 mt-1">Wood, stone, solids & fabrics</p>
              </div>
            </div>

            {/* 3. Pricing */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 sm:px-4">
              <div className="p-3 rounded-xl bg-[#eef5fb] text-[#0266c8] shrink-0">
                <BadgePercent className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Competitive Pricing</h3>
                <p className="text-xs text-slate-500 mt-0.5">Great trade & project value</p>
                <p className="text-[11px] text-slate-400 mt-1">Flexible order quantities</p>
              </div>
            </div>

            {/* 4. Reliability */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 sm:px-4">
              <div className="p-3 rounded-xl bg-[#eef5fb] text-[#0266c8] shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Reliable Supply</h3>
                <p className="text-xs text-slate-500 mt-0.5">UAE-wide delivery & samples</p>
                <p className="text-[11px] text-slate-400 mt-1">Dependable support & stock</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT STARLAM + WHO WE SUPPLY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: About Starlam */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
              ABOUT STARLAM
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-slate-900 tracking-tight leading-tight">
              Surface Selection <br />
              Made Simpler
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Starlam Building Materials Trading LLC is a Dubai-based supplier of 0.8mm decorative laminates and HPL for furniture, joinery and interior fit-out requirements across the UAE.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We combine consistent quality, wide design variety, competitive pricing and reliable supply to support contractors, carpenters, designers and retail partners.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#0266c8] hover:bg-[#0b345f] text-white font-semibold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg transition-colors shadow-sm"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-lg transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Who We Supply Grid */}
          <div className="lg:col-span-7 bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold font-serif-heading text-slate-900">
                Who We Supply
              </h3>
              <Link
                href="/about"
                className="text-xs font-semibold text-[#0266c8] hover:text-[#0b345f] flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WHO_WE_SUPPLY.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0266c8]/40 hover:shadow-md transition-all group"
                >
                  <div className="aspect-16/10 rounded-lg overflow-hidden bg-slate-100 mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#0266c8] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Individual customers are welcome too.
              </span>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Enquire on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED DESIGNS / POPULAR CHOICES */}
      <section className="bg-[#f0f6fc]/70 py-16 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
                FEATURED DESIGNS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-slate-900 tracking-tight mt-1">
                Popular Choices
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                A curated preview of our 0.8mm decorative laminates across woodgrains, marble, solids and textures. Contact us on WhatsApp for our full design folder.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/products"
                className="text-xs font-bold text-[#0266c8] hover:text-[#0b345f] flex items-center gap-1.5"
              >
                <span>View Selected Designs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {["All", "Woodgrain", "Stone & Marble", "Solid Colours", "Fabric & Textured", "Metallic & Special"].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    activeFilter === category
                      ? "bg-[#0266c8] text-white shadow-sm"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {filteredPopular.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} compact={true} />
            ))}
          </div>

          {/* Request Sample Banner (Updated from "Order Sample Box" to "Request Sample") */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="text-slate-600">
              Compare finishes and tones under your project lighting before finalizing your selection.
            </span>
            <button
              onClick={() => setIsSampleDrawerOpen(true)}
              className="bg-[#071e3d] text-white px-5 py-2.5 rounded-lg font-bold hover:bg-[#0266c8] transition-colors shrink-0 flex items-center gap-2"
            >
              <PackageCheck className="w-4 h-4" />
              <span>Request Sample</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. APPLICATIONS / DESIGNED FOR EVERY SPACE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
              APPLICATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading text-slate-900 tracking-tight mt-1">
              Designed for Every Space
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Versatile 0.8mm decorative laminates and HPL for homes and commercial spaces.
            </p>
          </div>

          <Link
            href="/applications"
            className="text-xs font-bold text-[#0266c8] hover:text-[#0b345f] flex items-center gap-1.5"
          >
            <span>View All Applications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 6 Application Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {APPLICATIONS.map((app) => (
            <Link
              key={app.id}
              href={`/applications#${app.slug}`}
              className="group relative aspect-4/5 rounded-xl overflow-hidden shadow-sm border border-slate-200 block"
            >
              <img
                src={app.image}
                alt={app.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071e3d]/90 via-[#071e3d]/30 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <h4 className="font-bold text-sm leading-tight text-white group-hover:text-sky-300 transition-colors">
                    {app.name}
                  </h4>
                  <p className="text-[10px] text-slate-300 mt-0.5 line-clamp-1">
                    {app.subtitle}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center group-hover:bg-[#0266c8] group-hover:text-white transition-colors shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. DUAL ACTION BANNER: E-CATALOGUE & SAMPLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: E-Catalogue */}
          <div className="bg-[#071e3d] text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl border border-white/10 group">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#0266c8]/20 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-3 z-10">
              <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                E-CATALOGUE
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif-heading">
                Explore Our Collection
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                View our 0.8mm decorative laminates with finishes, standard sheet size, and applications.
              </p>
            </div>

            <div className="pt-8 z-10 flex items-center gap-4">
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors shadow-sm"
              >
                <Download className="w-4 h-4 text-[#0266c8]" />
                <span>View Catalogue</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Request Sample */}
          <div className="bg-[#f0f6fc] text-slate-900 rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-sm border border-slate-200 group">
            <div className="space-y-3 z-10">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0266c8]">
                SAMPLES
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif-heading">
                Request Sample
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
                Compare colours, textures and finishes before your final selection via WhatsApp.
              </p>
            </div>

            <div className="pt-8 z-10 flex items-center gap-4">
              <button
                onClick={() => setIsSampleDrawerOpen(true)}
                className="inline-flex items-center gap-2 bg-[#0266c8] hover:bg-[#0b345f] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors shadow-sm"
              >
                <span>Request Sample</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SHARE YOUR REQUIREMENT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#071e3d] text-white">
          <img
            src="/images/app-commercial-spaces.png"
            alt="Modern commercial interior with decorative laminates"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              HAVE A REFERENCE?
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading leading-tight">
              Share Your Requirement
            </h2>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Have a design, drawing, or reference image? Send it to us on WhatsApp and our team will help you find the closest matching decorative laminates from our collection.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-7 py-4 rounded-xl transition-colors shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Reference on WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsReferenceModalOpen(true)}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-5 py-4 rounded-xl transition-colors shadow-md"
              >
                <span>Upload Online</span>
                <ArrowRight className="w-4 h-4 text-[#0266c8]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
