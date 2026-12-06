"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Phone,
  MessageCircle,
  Mail,
  ArrowRight,
  Search,
  ExternalLink
} from "lucide-react";
import { FAQS, FAQ_CATEGORIES } from "@/data/faqs";
import { COMPANY } from "@/data/company";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = FAQS.filter((faq) => {
    if (activeCategory !== "All" && faq.category !== activeCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="space-y-16 lg:space-y-24 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/supply-designers.png"
            alt="Decorative laminate sample selection"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              Your Questions <br />
              Answered
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Find quick answers to common questions about our 0.8mm decorative laminates, samples, delivery, orders and more.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Navigation Column */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3 lg:sticky lg:top-28">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 pt-2">
              FAQ Categories
            </div>

            <div className="space-y-1">
              <button
                onClick={() => setActiveCategory("All")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors ${
                  activeCategory === "All"
                    ? "bg-[#0266c8] text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span>All Topics</span>
                <span className="font-mono text-xs opacity-80">
                  {FAQS.length}
                </span>
              </button>

              {FAQ_CATEGORIES.map((cat) => {
                const count = FAQS.filter((f) => f.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors ${
                      activeCategory === cat
                        ? "bg-[#0266c8] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-xs opacity-80">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter questions..."
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8 space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;

                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs transition-all duration-200"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {faq.question}
                      </span>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 bg-[#0266c8] text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
                No matching questions found for &quot;{searchQuery}&quot;. Please contact our support team.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. STILL HAVE QUESTIONS? BIGGER CONTACT & WHATSAPP CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071e3d] text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                STILL HAVE QUESTIONS?
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif-heading">
                Get in Touch with Our Team
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Our team is happy to assist you with enquiries, pricing, sample requests or stock availability.
              </p>
            </div>

            {/* 3 Contact Cards with larger text */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {/* Call Us */}
              <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/15 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-white/10 text-sky-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <span className="text-base font-bold text-white">Call Us</span>
                </div>
                <div className="text-sm sm:text-base text-slate-100 space-y-1.5 pt-1 font-mono font-semibold">
                  <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-sky-300 block">
                    {COMPANY.phone}
                  </a>
                  <a href={`tel:${COMPANY.phone2.replace(/\s+/g, "")}`} className="hover:text-sky-300 block">
                    {COMPANY.phone2}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600/25 hover:bg-emerald-600/35 backdrop-blur-xs p-6 rounded-2xl border border-emerald-400/40 space-y-3 transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-emerald-500/30 text-emerald-300">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <span className="text-base font-bold text-white">WhatsApp</span>
                </div>
                <div className="text-sm sm:text-base text-white space-y-1 pt-1">
                  <div className="font-mono font-bold text-lg">{COMPANY.whatsapp}</div>
                  <div className="text-emerald-300 text-xs sm:text-sm font-semibold flex items-center gap-1">
                    <span>Click to chat on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>

              {/* Email Us */}
              <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/15 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-sky-500/20 text-sky-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span className="text-base font-bold text-white">Email Us</span>
                </div>
                <div className="text-sm text-slate-100 space-y-1 pt-1">
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-sky-300 block font-mono font-semibold break-all">
                    {COMPANY.email}
                  </a>
                  <div className="text-slate-400 text-xs">
                    For enquiries and project details
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-7 py-4 rounded-xl transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Our Team</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-xl transition-colors shadow-md"
              >
                <span>Contact & Location Map</span>
                <ArrowRight className="w-4 h-4 text-[#0266c8]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
