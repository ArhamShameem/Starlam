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
  DoorOpen,
  Home as HomeIcon,
  Briefcase,
  Store,
  Compass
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
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter products for live autocomplete
  const filteredQuickProducts = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.finish.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSelectProduct = (productId: string) => {
    setIsSearchFocused(false);
    setIsMobileSearchOpen(false);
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
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 transition-all duration-200 shadow-xs">
      {/* Top micro bar for UAE Phone / WhatsApp */}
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

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-2 xl:gap-4">
          {/* Logo */}
          <Link href="/" className="flex flex-col group shrink-0 select-none">
            <div className="flex items-center gap-1">
              <span className="text-xl sm:text-2xl 2xl:text-[26px] font-extrabold tracking-tight text-[#071e3d] group-hover:text-[#0266c8] transition-colors leading-none">
                STARLAM
              </span>
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#0266c8] mb-1.5 sm:mb-2"></span>
            </div>
            <span className="text-[8px] sm:text-[9.5px] font-semibold tracking-wider text-slate-500 uppercase -mt-0.5 sm:-mt-1 whitespace-nowrap">
              BUILDING MATERIALS TRADING LLC
            </span>
          </Link>

          {/* Desktop Navigation Links (Visible on xl and above, fully responsive without wrapping) */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5">
            {/* Home */}
            <Link
              href="/"
              className={`px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
              className={`px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
                className={`flex items-center gap-1 px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
                  <div className="space-y-1">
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
                className={`flex items-center gap-1 px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
              className={`px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
              className={`px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
              className={`px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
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
              className={`px-2 2xl:px-3 py-1.5 text-[13px] 2xl:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                pathname === "/contact"
                  ? "text-[#0266c8] font-bold border-b-2 border-[#0266c8] rounded-b-none"
                  : "text-slate-700 hover:text-[#0266c8] hover:bg-slate-50"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Controls: Responsive Search + Sample Cart + Quote CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop Search Bar (Responsive width that doesn't push links) */}
            <div className="relative hidden lg:block" ref={searchRef}>
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Search designs..."
                  className="w-32 lg:w-40 xl:w-44 2xl:w-60 pl-8 pr-3 py-1.5 xl:py-2 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0266c8] focus:bg-white focus:w-48 xl:focus:w-56 2xl:focus:w-72 transition-all duration-200"
                />
              </div>

              {/* Autocomplete dropdown */}
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in duration-150">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1 border-b border-slate-100">
                    Matching Laminates
                  </div>
                  {filteredQuickProducts.length > 0 ? (
                    <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                      {filteredQuickProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => handleSelectProduct(p.id)}
                          className="flex items-center gap-2.5 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-9 h-9 object-cover rounded-md border border-slate-200"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-xs font-bold text-[#071e3d]">
                                {p.code}
                              </span>
                              <span className="text-xs text-slate-700 font-medium truncate">
                                {p.name}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {p.category} • {p.finish}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-500">
                      No laminates matching &quot;{searchQuery}&quot;
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-100 px-2">
                    <Link
                      href={`/products?search=${encodeURIComponent(searchQuery)}`}
                      className="text-xs font-semibold text-[#0266c8] hover:underline flex items-center justify-between p-1.5"
                      onClick={() => setIsSearchFocused(false)}
                    >
                      <span>Explore all results</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Search Button (below lg) */}
            <button
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="lg:hidden p-2 rounded-full text-slate-600 hover:text-[#0266c8] hover:bg-slate-100 transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Sample Kit Bag Button */}
            <button
              onClick={() => setIsSampleDrawerOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-full text-slate-700 hover:text-[#0266c8] hover:bg-slate-100 transition-colors"
              title="View Sample Kit"
              aria-label="View Sample Kit"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {sampleItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#0266c8] text-white text-[10px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in-75">
                  {sampleItems.length}
                </span>
              )}
            </button>

            {/* Request a Quote Button */}
            <button
              onClick={() => openQuoteModal(null)}
              className="bg-[#0266c8] hover:bg-[#071e3d] text-white text-xs sm:text-xs 2xl:text-sm font-semibold px-3 sm:px-4 2xl:px-5 py-2 sm:py-2.5 rounded-lg shadow-xs transition-all duration-200 flex items-center gap-1.5 group shrink-0 whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Mobile / Tablet Menu Trigger (Visible below xl) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-1.5 sm:p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-900" />
              ) : (
                <Menu className="w-6 h-6 text-slate-900" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Input Drawer (appears when search icon clicked on mobile/tablet) */}
      {isMobileSearchOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-slate-50 px-4 py-2.5 animate-in slide-in-from-top-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  setIsMobileSearchOpen(false);
                  router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
                }
              }}
              placeholder="Search design codes, finishes, colours..."
              className="w-full pl-9 pr-9 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {filteredQuickProducts.length > 0 && (
            <div className="mt-2 bg-white rounded-lg border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-lg">
              {filteredQuickProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleSelectProduct(p.id)}
                  className="flex items-center gap-2.5 p-2 hover:bg-slate-50 cursor-pointer"
                >
                  <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-mono font-bold text-[#071e3d] mr-1">{p.code}</span>
                    <span className="text-xs text-slate-700 font-medium">{p.name}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile & Tablet Full Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-8 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto animate-in slide-in-from-top-2">
          {/* Quick Search on Mobile Menu */}
          <div className="mb-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchQuery.trim()) {
                    setIsMobileMenuOpen(false);
                    router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
                  }
                }}
                placeholder="Search designs, colours, finishes..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
              />
            </div>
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

            {/* Products Accordion */}
            <div className="py-1">
              <Link
                href="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                <span>Products Collection</span>
                <span className="text-[10px] bg-[#0266c8]/10 text-[#0266c8] px-2 py-0.5 rounded-full font-mono">
                  129+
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

            {/* Applications Accordion */}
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

          {/* Mobile Actions */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-3">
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

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openQuoteModal(null);
              }}
              className="w-full bg-[#0266c8] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-600 px-1">
              <span>Dubai Desk:</span>
              <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="font-bold text-[#071e3d]">
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
