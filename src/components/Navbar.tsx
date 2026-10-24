"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ChevronDown,
  ShoppingBag,
  ArrowRight,
  Menu,
  X,
  Phone,
  Sparkles,
  Layers,
  Grid,
  Palette,
  Flame,
  ExternalLink,
  CheckCircle2
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { APPLICATIONS } from "@/data/applications";
import { COMPANY } from "@/data/company";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sampleItems, setIsSampleDrawerOpen, openQuoteModal } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isApplicationsDropdownOpen, setIsApplicationsDropdownOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus search input when modal opens
  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isSearchModalOpen]);

  // Keyboard shortcut (Ctrl+K or Cmd+K) to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsSearchModalOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter products for search
  const filteredQuickProducts = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.finish.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const handleSelectProduct = (productId: string) => {
    setIsSearchModalOpen(false);
    setIsMobileMenuOpen(false);
    setSearchQuery("");
    router.push(`/products?highlight=${productId}`);
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Layers":
        return <Layers className="w-3.5 h-3.5 text-[#0266c8]" />;
      case "Grid":
        return <Grid className="w-3.5 h-3.5 text-[#0266c8]" />;
      case "Palette":
        return <Palette className="w-3.5 h-3.5 text-[#0266c8]" />;
      case "Sparkles":
        return <Sparkles className="w-3.5 h-3.5 text-[#0266c8]" />;
      case "Flame":
        return <Flame className="w-3.5 h-3.5 text-[#0266c8]" />;
      default:
        return <Layers className="w-3.5 h-3.5 text-[#0266c8]" />;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 transition-all duration-200 shadow-2xs">
        {/* 1. Top Announcement Bar (UAE hotline) */}
        <div className="bg-[#071e3d] text-slate-300 text-xs py-1.5 px-4 hidden lg:block">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4 xl:gap-6">
              <span className="flex items-center gap-1.5 text-[11px] xl:text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                UAE Ready Stock & Fast Dispatch
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-[11px] xl:text-xs text-slate-300">
                Serving Interior Contractors, Joinery & Fit-Out Across UAE
              </span>
            </div>
            <div className="flex items-center gap-4 xl:gap-5 text-[11px] xl:text-xs">
              <a
                href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                className="hover:text-white transition-colors flex items-center gap-1.5"
              >
                <Phone className="w-3 h-3 text-[#0266c8]" />
                {COMPANY.phone}
              </a>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium flex items-center gap-1"
              >
                WhatsApp Support
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* 2. Main Navigation Bar */}
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Logo */}
            <Link href="/" className="flex flex-col group shrink-0 select-none mr-2">
              <div className="flex items-center gap-1">
                <span className="text-lg sm:text-2xl 2xl:text-[26px] font-extrabold tracking-tight text-[#071e3d] group-hover:text-[#0266c8] transition-colors leading-none">
                  STARLAM
                </span>
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#0266c8] mb-1 sm:mb-1.5"></span>
              </div>
              <span className="text-[7.5px] sm:text-[9.5px] font-semibold tracking-wider text-slate-500 uppercase -mt-0.5 whitespace-nowrap">
                BUILDING MATERIALS TRADING LLC
              </span>
            </Link>

            {/* Desktop Navigation Links (Only shown on xl: 1280px and wider, strictly single line) */}
            <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5">
              {/* Home */}
              <Link
                href="/"
                className={`px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  pathname === "/"
                    ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                    : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                }`}
              >
                Home
              </Link>

              {/* About Us */}
              <Link
                href="/about"
                className={`px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  pathname === "/about"
                    ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                    : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                }`}
              >
                About Us
              </Link>

              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsProductsDropdownOpen(true)}
                onMouseLeave={() => setIsProductsDropdownOpen(false)}
              >
                <Link
                  href="/products"
                  className={`flex items-center gap-1 px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                    pathname.startsWith("/products")
                      ? "text-[#0266c8] font-bold"
                      : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isProductsDropdownOpen ? "rotate-180 text-[#0266c8]" : "text-slate-400"
                    }`}
                  />
                </Link>

                {isProductsDropdownOpen && (
                  <div className="absolute top-full left-0 w-72 bg-white rounded-xl shadow-xl border border-slate-100 p-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 mb-1">
                      Laminate Collections
                    </div>
                    <div className="space-y-0.5">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products?category=${encodeURIComponent(cat.name)}`}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors group"
                          onClick={() => setIsProductsDropdownOpen(false)}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="p-1 rounded-md bg-slate-100 text-slate-600 group-hover:bg-[#0266c8]/10 group-hover:text-[#0266c8] transition-colors">
                              {getCategoryIcon(cat.icon)}
                            </div>
                            <span className="text-xs font-medium text-slate-800 group-hover:text-[#0266c8]">
                              {cat.name}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-mono">
                            {cat.count}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-100 px-2">
                      <Link
                        href="/products"
                        className="text-xs font-semibold text-[#0266c8] hover:text-[#0b345f] flex items-center justify-between py-1"
                        onClick={() => setIsProductsDropdownOpen(false)}
                      >
                        <span>View All 129+ Designs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Applications Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsApplicationsDropdownOpen(true)}
                onMouseLeave={() => setIsApplicationsDropdownOpen(false)}
              >
                <Link
                  href="/applications"
                  className={`flex items-center gap-1 px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                    pathname.startsWith("/applications")
                      ? "text-[#0266c8] font-bold"
                      : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                  }`}
                >
                  <span>Applications</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isApplicationsDropdownOpen ? "rotate-180 text-[#0266c8]" : "text-slate-400"
                    }`}
                  />
                </Link>

                {isApplicationsDropdownOpen && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 mb-1">
                      Application Spaces
                    </div>
                    <div className="space-y-0.5">
                      {APPLICATIONS.map((app) => (
                        <Link
                          key={app.id}
                          href={`/applications#${app.slug}`}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors group"
                          onClick={() => setIsApplicationsDropdownOpen(false)}
                        >
                          <span className="text-xs font-medium text-slate-800 group-hover:text-[#0266c8]">
                            {app.name}
                          </span>
                          <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-[#0266c8] transition-colors" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Catalogue */}
              <Link
                href="/catalogue"
                className={`px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  pathname === "/catalogue"
                    ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                    : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                }`}
              >
                Catalogue
              </Link>

              {/* Why Starlam */}
              <Link
                href="/why-starlam"
                className={`px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  pathname === "/why-starlam"
                    ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                    : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                }`}
              >
                Why Starlam
              </Link>

              {/* FAQ */}
              <Link
                href="/faq"
                className={`px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  pathname === "/faq"
                    ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                    : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                }`}
              >
                FAQ
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className={`px-2 2xl:px-2.5 py-1 text-xs 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  pathname === "/contact"
                    ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                    : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right Controls Area: Perfectly Sized & Never Overflowing */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Desktop Search Button (Icon + Label on wide screens, Icon on laptop/mobile) */}
              <button
                onClick={() => setIsSearchModalOpen(true)}
                className="flex items-center gap-2 p-2 2xl:px-3 2xl:py-2 text-slate-600 hover:text-[#0266c8] hover:bg-slate-100 rounded-full 2xl:rounded-lg border border-transparent 2xl:border-slate-200 2xl:bg-slate-50 transition-colors"
                title="Search designs (Ctrl+K)"
                aria-label="Search designs"
              >
                <Search className="w-4 h-4 sm:w-4 sm:h-4 text-slate-500" />
                <span className="hidden 2xl:inline text-xs text-slate-400 whitespace-nowrap">
                  Search designs...
                </span>
                <kbd className="hidden 2xl:inline text-[10px] font-mono text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs">
                  ⌘K
                </kbd>
              </button>

              {/* Sample Kit Bag Button */}
              <button
                onClick={() => setIsSampleDrawerOpen(true)}
                className="relative p-2 sm:p-2 rounded-full text-slate-700 hover:text-[#0266c8] hover:bg-slate-100 transition-colors shrink-0"
                title="View Sample Kit"
                aria-label="View Sample Kit"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {sampleItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#0266c8] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in-75">
                    {sampleItems.length}
                  </span>
                )}
              </button>

              {/* "Request a Quote" Button:
                  - Visible on sm+ (tablets & desktop)
                  - Hidden on xs mobile screens to ensure the hamburger icon fits comfortably without clipping */}
              <button
                onClick={() => openQuoteModal(null)}
                className="hidden sm:inline-flex bg-[#0266c8] hover:bg-[#071e3d] text-white text-xs 2xl:text-sm font-semibold px-3 2xl:px-4 py-2 2xl:py-2.5 rounded-lg shadow-2xs transition-all duration-200 items-center gap-1.5 group shrink-0 whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Mobile / Tablet Menu Trigger (Visible on screens below xl) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Mobile & Tablet Menu Drawer (when hamburger clicked) */}
        {isMobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-8 shadow-2xl max-h-[calc(100vh-65px)] overflow-y-auto animate-in slide-in-from-top-2">
            {/* Quick Search on Mobile Drawer */}
            <div className="mb-4">
              <div
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchModalOpen(true);
                }}
                className="flex items-center gap-2.5 w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-400 cursor-pointer"
              >
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Search designs, colours, finishes...</span>
              </div>
            </div>

            {/* Mobile Quote Primary CTA Button */}
            <div className="mb-4 sm:hidden">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openQuoteModal(null);
                }}
                className="w-full bg-[#0266c8] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Request a Project Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col space-y-1">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === "/" ? "bg-[#0266c8]/10 text-[#0266c8]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === "/about" ? "bg-[#0266c8]/10 text-[#0266c8]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                About Us
              </Link>

              {/* Products Sub-section */}
              <div className="py-1">
                <Link
                  href="/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 rounded-lg"
                >
                  <span>Products Collection</span>
                  <span className="text-[10px] bg-[#0266c8]/10 text-[#0266c8] px-2 py-0.5 rounded-full font-mono">
                    129+ Designs
                  </span>
                </Link>
                <div className="pl-6 pr-2 py-1 space-y-1">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between py-1.5 px-2 text-xs text-slate-600 hover:text-[#0266c8] rounded"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{cat.count}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Applications Sub-section */}
              <div className="py-1">
                <Link
                  href="/applications"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 rounded-lg"
                >
                  <span>Applications</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
                <div className="pl-6 pr-2 py-1 grid grid-cols-2 gap-1 text-xs text-slate-600">
                  {APPLICATIONS.map((app) => (
                    <Link
                      key={app.id}
                      href={`/applications#${app.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-1 px-2 hover:text-[#0266c8] truncate"
                    >
                      • {app.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/catalogue"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === "/catalogue" ? "bg-[#0266c8]/10 text-[#0266c8]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Catalogue
              </Link>

              <Link
                href="/why-starlam"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === "/why-starlam" ? "bg-[#0266c8]/10 text-[#0266c8]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Why Starlam
              </Link>

              <Link
                href="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === "/faq" ? "bg-[#0266c8]/10 text-[#0266c8]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                FAQ
              </Link>

              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === "/contact" ? "bg-[#0266c8]/10 text-[#0266c8]" : "text-slate-800 hover:bg-slate-50"
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Bottom Contact and Cart */}
            <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSampleDrawerOpen(true);
                }}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#0266c8]" />
                  Your Sample Basket
                </span>
                <span className="bg-[#0266c8] text-white text-[11px] px-2 py-0.5 rounded-full font-bold">
                  {sampleItems.length} Selected
                </span>
              </button>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-600 px-1">
                <span>Dubai Sales Desk:</span>
                <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="font-bold text-[#071e3d]">
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 4. Global Search Modal (Ctrl+K or Search Icon click) */}
      {isSearchModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-start justify-center p-4 pt-16 sm:pt-24 text-center">
            {/* Backdrop */}
            <div
              onClick={() => setIsSearchModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            />

            {/* Search Dialog Box */}
            <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all w-full max-w-lg border border-slate-200">
              <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      setIsSearchModalOpen(false);
                      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
                    }
                  }}
                  placeholder="Search design code (e.g. SL-102), woodgrain, marble, matte..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden"
                />
                <button
                  onClick={() => setIsSearchModalOpen(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Results */}
              <div className="p-3 max-h-80 overflow-y-auto">
                {searchQuery.trim().length > 0 ? (
                  filteredQuickProducts.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {filteredQuickProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => handleSelectProduct(p.id)}
                          className="flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-11 h-11 object-cover rounded-lg border border-slate-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-xs font-bold text-[#071e3d]">
                                {p.code}
                              </span>
                              <span className="text-xs text-slate-800 font-medium truncate">
                                {p.name}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              {p.category} • {p.finish} • 4x8 ft
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-xs text-slate-500">
                      No laminates matching &quot;{searchQuery}&quot;
                    </div>
                  )
                ) : (
                  <div className="py-4 px-2 space-y-3">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Popular Categories
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.slug}
                          onClick={() => {
                            setIsSearchModalOpen(false);
                            router.push(`/products?category=${encodeURIComponent(cat.name)}`);
                          }}
                          className="bg-slate-100 hover:bg-[#0266c8]/10 hover:text-[#0266c8] text-slate-700 text-xs px-3 py-1.5 rounded-lg transition-colors"
                        >
                          {cat.name} ({cat.count})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {searchQuery.trim().length > 0 && (
                <div className="p-3 border-t border-slate-100 bg-slate-50 text-right">
                  <button
                    onClick={() => {
                      setIsSearchModalOpen(false);
                      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
                    }}
                    className="text-xs font-semibold text-[#0266c8] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View all matching results</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
