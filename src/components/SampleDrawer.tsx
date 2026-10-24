"use client";

import React, { useState } from "react";
import { X, Trash2, ArrowRight, CheckCircle2, PackageCheck, MapPin, Phone, Building } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { COMPANY } from "@/data/company";

export default function SampleDrawer() {
  const { sampleItems, removeSample, clearSamples, isSampleDrawerOpen, setIsSampleDrawerOpen } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    emirate: "Dubai",
    address: "",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isSampleDrawerOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    clearSamples();
    setIsSampleDrawerOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsSampleDrawerOpen(false)}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-[#0266c8]" />
              <h3 className="font-bold text-slate-900 text-lg">
                Complimentary Sample Kit
              </h3>
            </div>
            <button
              onClick={() => setIsSampleDrawerOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  Sample Request Dispatched!
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Your sample kit containing{" "}
                  <strong>{sampleItems.length} laminate samples</strong> has been scheduled for dispatch to{" "}
                  <strong>{formData.emirate}</strong>.
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-left space-y-1.5 font-mono text-slate-600">
                  <div>Reference No: STL-SMP-{Math.floor(100000 + Math.random() * 900000)}</div>
                  <div>Estimated Delivery: 24 - 48 Hours across UAE</div>
                  <div>Carrier: Starlam Logistics / Courier</div>
                </div>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="w-full bg-[#0266c8] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#0b345f] transition-colors"
                  >
                    Done & Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Information Banner */}
                <div className="bg-[#0266c8]/10 border border-[#0266c8]/20 rounded-xl p-3.5 text-xs text-[#0b345f]">
                  <p className="font-semibold mb-1">
                    Free Architect & Contractor Samples
                  </p>
                  <p className="text-slate-600">
                    Select up to 5 laminate designs. We deliver complimentary 15x10 cm physical swatches straight to your office or job site anywhere in the UAE.
                  </p>
                </div>

                {/* Selected Samples List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <span>Selected Swatches ({sampleItems.length})</span>
                    {sampleItems.length > 0 && (
                      <button
                        onClick={clearSamples}
                        className="text-rose-500 hover:text-rose-700 capitalize flex items-center gap-1 font-normal"
                      >
                        <Trash2 className="w-3 h-3" />
                        Clear all
                      </button>
                    )}
                  </div>

                  {sampleItems.length === 0 ? (
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-400">
                      <p className="text-sm font-medium">No samples added yet</p>
                      <p className="text-xs mt-1 text-slate-500">
                        Browse our collection and click the &quot;+&quot; button on any laminate card to add it to your kit.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {sampleItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 object-cover rounded-md border border-slate-200 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 truncate">
                                <span className="font-mono text-[#0266c8] mr-1.5">{item.code}</span>
                                {item.name}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {item.category} • {item.finish}
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => removeSample(item.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Shipping Details Form */}
                {sampleItems.length > 0 && (
                  <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-slate-200">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Delivery Information (UAE)
                    </h4>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Tariq Al Mansoor"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Company / Joinery
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Studio / Contractor"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          UAE Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+971 50 123 4567"
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Emirate *
                      </label>
                      <select
                        value={formData.emirate}
                        onChange={(e) => setFormData({ ...formData, emirate: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                      >
                        <option value="Dubai">Dubai</option>
                        <option value="Abu Dhabi">Abu Dhabi</option>
                        <option value="Sharjah">Sharjah</option>
                        <option value="Ajman">Ajman</option>
                        <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                        <option value="Fujairah">Fujairah</option>
                        <option value="Umm Al Quwain">Umm Al Quwain</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Site / Office Address *
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="Building / Warehouse / Street, Area"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#0266c8] hover:bg-[#0b345f] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-md flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Processing Dispatch...</span>
                      ) : (
                        <>
                          <span>Submit Free Sample Order</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
