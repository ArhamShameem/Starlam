"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { CATEGORIES } from "@/data/products";
import { useApp } from "@/context/AppContext";

export default function Footer() {
  const { setIsReferenceModalOpen } = useApp();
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

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Dubai-based supplier of 0.8mm decorative laminates and high-pressure laminates (HPL) for furniture, joinery, and interior fit-outs — built on quality, variety, competitive pricing, and reliability.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors flex items-center gap-2 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
              <button
                onClick={() => setIsReferenceModalOpen(true)}
                className="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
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
                  Decorative Laminates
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
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Location Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Collections (0.8mm)
            </h4>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/products"
                  className="text-sm font-semibold text-[#38bdf8] hover:underline"
                >
                  Explore Selected Designs →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details (Bigger & Clearer) */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Dubai Office & Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38bdf8] shrink-0 mt-1" />
                <div>
                  <span className="block">{COMPANY.address}</span>
                  <Link
                    href="/contact#location-map"
                    className="text-xs text-[#38bdf8] hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    View Location Map <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#38bdf8] shrink-0 mt-1" />
                <div className="font-semibold space-y-1">
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors block"
                  >
                    {COMPANY.phone}
                  </a>
                  <a
                    href={`tel:${COMPANY.phone2.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors block"
                  >
                    {COMPANY.phone2}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <div>
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors block"
                  >
                    WhatsApp: {COMPANY.whatsapp}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38bdf8] shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-white transition-colors break-all text-xs sm:text-sm"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
                <span>{COMPANY.workingHours}</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-white mb-1.5">
                Updates & New Arrivals
              </div>
              {subscribed ? (
                <div className="text-xs text-emerald-400 flex items-center gap-1.5 py-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Thank you for subscribing!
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <span>Decorative Laminates & HPL (0.8mm)</span>
            <span>•</span>
            <span>Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
