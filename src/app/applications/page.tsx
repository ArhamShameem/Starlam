"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  CheckCircle2,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { APPLICATIONS } from "@/data/applications";
import { COMPANY } from "@/data/company";
import { useApp } from "@/context/AppContext";

export default function ApplicationsPage() {
  const { setIsSampleDrawerOpen, setIsReferenceModalOpen } = useApp();

  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/app-living-rooms.png"
            alt="Modern interior decorative laminates"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              APPLICATIONS
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              Designed for <br /> Every Space
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Versatile 0.8mm decorative laminates and HPL for modern interiors, from homes to commercial spaces across the UAE.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsSampleDrawerOpen(true)}
                className="bg-[#0266c8] hover:bg-[#0256a8] text-white font-semibold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl transition-colors shadow-sm"
              >
                Request Sample
              </button>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Applications Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {APPLICATIONS.map((app, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={app.id}
              id={app.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 border-t border-slate-200 ${
                index === 0 ? "border-t-0 pt-0" : ""
              }`}
            >
              {/* Image Side */}
              <div
                className={`lg:col-span-6 ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-xl border border-slate-200 group">
                  <img
                    src={app.image}
                    alt={app.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-4 left-4 bg-[#071e3d]/85 text-white backdrop-blur-xs text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {app.subtitle}
                  </div>
                </div>
              </div>

              {/* Text & Recommendation Side */}
              <div
                className={`lg:col-span-6 space-y-5 ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0266c8]">
                    0{index + 1} / APPLICATION
                  </span>
                  <h2 className="text-3xl font-bold font-serif-heading text-slate-900 mt-1">
                    {app.name}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {app.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Highlights
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                    {app.specHighlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Styles */}
                <div className="bg-[#f0f6fc] p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-[#071e3d] uppercase tracking-wider">
                    Popular Styles for this Space
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {app.popularDesigns.map((code, i) => (
                      <span
                        key={i}
                        className="bg-white text-slate-800 text-xs font-medium px-3 py-1 rounded-md border border-slate-200 shadow-2xs"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0266c8] hover:text-[#0b345f] transition-colors"
                  >
                    <span>Browse Laminates</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. Dual Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#071e3d] text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                E-CATALOGUE
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif-heading">
                Explore Our Collection
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                View our decorative laminates with details, finishes and applications.
              </p>
            </div>
            <div className="pt-8">
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors shadow-sm"
              >
                <Download className="w-4 h-4 text-[#0266c8]" />
                <span>View Catalogue</span>
              </Link>
            </div>
          </div>

          <div className="bg-[#f0f6fc] text-slate-900 rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-sm border border-slate-200">
            <div className="space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0266c8]">
                SAMPLES
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif-heading">
                Request Sample
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
                Compare colours, textures and finishes before your final selection.
              </p>
            </div>
            <div className="pt-8">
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

      {/* 4. Have a reference? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16">
          <img
            src="/images/app-commercial-spaces.png"
            alt="Commercial interior"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              HAVE A REFERENCE?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading leading-tight">
              Share Your Requirement
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Have a design, drawing or reference image? Send it to us on WhatsApp and we&apos;ll help you find the closest matching decorative laminates.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send on WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsReferenceModalOpen(true)}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl transition-colors shadow-md"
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
