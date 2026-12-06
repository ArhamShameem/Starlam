"use client";

import React from "react";
import { X, Trash2, MessageCircle, PackageCheck, ExternalLink } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { buildWhatsAppLink } from "@/data/company";

export default function SampleDrawer() {
  const {
    sampleItems,
    removeSample,
    clearSamples,
    isSampleDrawerOpen,
    setIsSampleDrawerOpen
  } = useApp();

  if (!isSampleDrawerOpen) return null;

  const generateSampleWhatsAppUrl = () => {
    if (sampleItems.length === 0) {
      return buildWhatsAppLink(
        "Hello Starlam! I would like to request decorative laminate samples (0.8mm)."
      );
    }

    const listText = sampleItems
      .map((item, idx) => `${idx + 1}. ${item.code} - ${item.name} (${item.category}, ${item.finish}, 0.8mm)`)
      .join("\n");

    const message = `Hello Starlam! I would like to request physical samples for the following decorative laminates:\n\n${listText}\n\nPlease share availability and next steps.`;
    return buildWhatsAppLink(message);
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
            <div className="flex items-center gap-2.5">
              <PackageCheck className="w-6 h-6 text-[#0266c8]" />
              <h3 className="font-bold text-slate-900 text-lg">
                Request Sample
              </h3>
            </div>
            <button
              onClick={() => setIsSampleDrawerOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              aria-label="Close sample drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* Information Banner */}
            <div className="bg-[#0266c8]/10 border border-[#0266c8]/20 rounded-xl p-4 text-sm text-[#0b345f]">
              <p className="font-bold mb-1">
                Compare Samples Before Ordering
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Select the 0.8mm decorative laminate designs you would like to inspect, then send your chosen list directly to our team on WhatsApp.
              </p>
            </div>

            {/* Selected Samples List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span>Chosen Samples ({sampleItems.length})</span>
                {sampleItems.length > 0 && (
                  <button
                    onClick={clearSamples}
                    className="text-rose-500 hover:text-rose-700 capitalize flex items-center gap-1 font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear all
                  </button>
                )}
              </div>

              {sampleItems.length === 0 ? (
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-400">
                  <p className="text-sm font-semibold text-slate-600">
                    No samples selected yet
                  </p>
                  <p className="text-xs mt-1.5 text-slate-500 leading-relaxed">
                    Browse our laminates and click the &quot;+&quot; button on any card to add it to your sample list, or message us directly on WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sampleItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 truncate">
                            <span className="font-mono text-[#0266c8] mr-1.5">
                              {item.code}
                            </span>
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {item.category} • {item.finish} • 0.8mm
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeSample(item.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                        title="Remove"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Direct WhatsApp Redirect Footer (No checkout form) */}
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <a
              href={generateSampleWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-5 rounded-xl text-sm font-bold transition-colors shadow-md flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-5 h-5" />
              <span>
                {sampleItems.length > 0
                  ? `Request ${sampleItems.length} Sample${sampleItems.length > 1 ? "s" : ""} on WhatsApp`
                  : "Request Sample on WhatsApp"}
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="text-xs text-slate-500 text-center">
              Redirects directly to WhatsApp with your selected laminate codes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
