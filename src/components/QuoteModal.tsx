"use client";

import React, { useState } from "react";
import { X, CheckCircle2, ArrowRight, MessageSquare, Phone, Building, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { COMPANY } from "@/data/company";

export default function QuoteModal() {
  const { isQuoteModalOpen, setIsQuoteModalOpen, selectedQuoteProduct } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    projectType: "Interior Joinery",
    quantity: "21 - 50 sheets",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isQuoteModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  const handleClose = () => {
    setIsQuoteModalOpen(false);
    setSubmitted(false);
  };

  const generateWhatsAppMessage = () => {
    const itemText = selectedQuoteProduct
      ? ` regarding product ${selectedQuoteProduct.code} (${selectedQuoteProduct.name})`
      : "";
    const msg = `Hello Starlam! I would like to request an instant quote${itemText}. My project is ${formData.projectType || "Interior Fitout"}, estimated ${formData.quantity}.`;
    return `https://wa.me/971582828477?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        {/* Backdrop */}
        <div
          onClick={handleClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        />

        {/* Modal Container */}
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-slate-200">
          {/* Header */}
          <div className="bg-[#071e3d] p-6 text-white flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#0284c7]">
                Starlam Project Quotations
              </span>
              <h3 className="text-xl font-bold font-serif-heading">
                Request a Competitive Quote
              </h3>
            </div>
            <button
              onClick={handleClose}
              className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Selected Product Banner if opened from a specific product */}
          {selectedQuoteProduct && (
            <div className="bg-[#f0f6fc] border-b border-slate-200 p-3.5 flex items-center gap-3">
              <img
                src={selectedQuoteProduct.image}
                alt={selectedQuoteProduct.name}
                className="w-12 h-12 rounded-lg object-cover border border-slate-300"
              />
              <div className="text-xs">
                <div className="text-slate-500 uppercase tracking-wider font-semibold">
                  Selected Specification:
                </div>
                <div className="font-bold text-slate-900 text-sm">
                  <span className="font-mono text-[#0266c8] mr-1.5">
                    {selectedQuoteProduct.code}
                  </span>
                  {selectedQuoteProduct.name}
                </div>
                <div className="text-slate-600">
                  {selectedQuoteProduct.category} • {selectedQuoteProduct.finish} (1220x2440mm)
                </div>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  Quote Request Received!
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our commercial team is calculating your project rates and will respond to{" "}
                  <strong>{formData.email || formData.phone}</strong> within 1-2 business hours.
                </p>

                <div className="pt-2">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-5 py-3 rounded-lg shadow-sm transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Speed up via WhatsApp (+971 58 282 8477)
                  </a>
                </div>

                <div className="pt-3">
                  <button
                    onClick={handleClose}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Salim Al Hashimi"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Company / Workshop
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Apex Fitout LLC"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      UAE Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 000 0000"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.ae"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Project Sector
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    >
                      <option value="Interior Joinery">Interior Joinery & Millwork</option>
                      <option value="Commercial Fit-Out">Commercial Office Fit-Out</option>
                      <option value="Hospitality & Hotels">Hotel & Hospitality</option>
                      <option value="Residential Villa">Luxury Residential Villa</option>
                      <option value="Retail & Showrooms">Retail & Storefronts</option>
                      <option value="Building Materials Trader">Wholesale Resale</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Estimated Sheet Volume
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    >
                      <option value="1 - 20 sheets">1 - 20 sheets</option>
                      <option value="21 - 50 sheets">21 - 50 sheets</option>
                      <option value="51 - 200 sheets">51 - 200 sheets</option>
                      <option value="200+ sheets (Container / Bulk)">200+ sheets (Bulk Commercial)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Bill of Quantities (BOQ) or Specific Codes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="List desired codes (e.g., SL-102, SL-208), core thickness (0.8mm/1.0mm), delivery location, or timeline..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:flex-1 bg-[#0266c8] hover:bg-[#0b345f] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    {loading ? "Generating..." : "Submit Quote Request"}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Quote</span>
                  </a>
                </div>

                <p className="text-[11px] text-slate-400 text-center pt-1">
                  Guaranteed trade pricing with UAE delivery. Inquiries answered within 1-2 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
