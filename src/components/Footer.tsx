"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Layers,
  Send,
  CheckCircle2
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { CATEGORIES } from "@/data/products";
import { useApp } from "@/context/AppContext";

export default function Footer() {
  const { openQuoteModal, setIsReferenceModalOpen } = useApp();
  const [subscribed, setSubscribed] = React.useState(false);
  const [email, setEmail] = React.useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#071e3d] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info & Vision */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-white group-hover:text-[#0284c7] transition-colors">
                  STARLAM
                </span>
                <span className="w-2 h-2 rounded-full bg-[#0284c7] mb-2"></span>
              </div>
              <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase -mt-1 block">
                BUILDING MATERIALS TRADING LLC
              </span>
            </Link>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Dubai-based premier supplier of high-pressure decorative laminates (HPL) and architectural surface panels. Serving interior contractors, joinery workshops, and fit-out professionals across all seven emirates of the UAE.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => openQuoteModal(null)}
                className="bg-[#0266c8] hover:bg-[#0256a8] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
              >
                Request a Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsReferenceModalOpen(true)}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
              >
                Share Requirement
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Laminate Products
                </Link>
              </li>
              <li>
                <Link href="/applications" className="hover:text-white transition-colors">
                  Applications
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="hover:text-white transition-colors">
                  E-Catalogue
                </Link>
              </li>
              <li>
                <Link href="/why-starlam" className="hover:text-white transition-colors">
                  Why Starlam
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Locations
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Collections
            </h4>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-slate-500 font-mono">
                      {cat.count}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/products"
                  className="text-xs font-semibold text-[#0284c7] hover:underline"
                >
                  View All 129+ Designs →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Dubai Office & Warehouse
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                <span>
                  Industrial Area, Dubai, United Arab Emirates
                  <br />
                  <span className="text-slate-500">Fast UAE-Wide Logistics</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0284c7] shrink-0" />
                <div>
                  <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors block">
                    {COMPANY.phone}
                  </a>
                  <a href={`tel:${COMPANY.phone2.replace(/\s+/g, "")}`} className="hover:text-white transition-colors block">
                    {COMPANY.phone2}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0284c7] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors break-all">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                <span>{COMPANY.workingHours}</span>
              </li>
            </ul>

            {/* Newsletter / Catalogue request */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-white mb-1.5">
                Subscribe for New Arrivals
              </div>
              {subscribed ? (
                <div className="text-xs text-emerald-400 flex items-center gap-1.5 py-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Thank you! You will receive our new collection alerts.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                  <input
                    type="email"
                    required
                    placeholder="Enter business email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:border-[#0284c7]"
                  />
                  <button
                    type="submit"
                    className="bg-[#0266c8] hover:bg-[#0256a8] text-white p-2 rounded-md shrink-0"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Decorative Laminates & HPL UAE</span>
            <span>•</span>
            <span>ISO Quality Standards</span>
            <span>•</span>
            <span>Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
