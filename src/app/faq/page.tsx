"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  ChevronDown,
  Phone,
  MessageSquare,
  Mail,
  ArrowRight,
  Layers,
  Sparkles,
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
            src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80"
            alt="Laminate swatches"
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
              Find quick answers to common questions about our laminates, samples, delivery, orders and more. If you need further assistance, feel free to contact us.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Navigation Column */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3 sticky top-28">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 pt-2">
              FAQ Categories
            </div>

            <div className="space-y-1">
              <button
                onClick={() => setActiveCategory("All")}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  activeCategory === "All"
                    ? "bg-[#0266c8] text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span>All Topics</span>
                <span className="font-mono text-[10px] opacity-80">
                  {FAQS.length}
                </span>
              </button>

              {FAQ_CATEGORIES.map((cat) => {
                const count = FAQS.filter((f) => f.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                      activeCategory === cat
                        ? "bg-[#0266c8] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick search inside FAQ */}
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
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
                No matching questions found for &quot;{searchQuery}&quot;. Please contact our support team.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. STILL HAVE QUESTIONS? GET IN TOUCH WITH OUR TEAM */}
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
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Our team is happy to assist you with any enquiries, quotations, sample requests or technical information.
              </p>
            </div>

            {/* 3 Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {/* Call Us */}
              <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/10 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/10 text-sky-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-white">Call Us</span>
                </div>
                <div className="text-xs text-slate-300 space-y-1 pt-1 font-mono">
                  <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-white block">
                    {COMPANY.phone}
                  </a>
                  <a href={`tel:${COMPANY.phone2.replace(/\s+/g, "")}`} className="hover:text-white block">
                    {COMPANY.phone2}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/10 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-white">WhatsApp</span>
                </div>
                <div className="text-xs text-slate-300 space-y-1 pt-1">
                  <div className="font-mono">{COMPANY.whatsapp}</div>
                  <div className="text-emerald-400 text-[11px] font-semibold">
                    Quick response within minutes
                  </div>
                </div>
              </div>

              {/* Email Us */}
              <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/10 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-white">Email Us</span>
                </div>
                <div className="text-xs text-slate-300 space-y-1 pt-1">
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-white block font-mono">
                    {COMPANY.email}
                  </a>
                  <div className="text-slate-400 text-[11px]">
                    For enquiries and quotations
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#071e3d] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors shadow-md"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 text-[#0266c8]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
