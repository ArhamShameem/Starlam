"use client";

import React, { useState } from "react";
import { X, UploadCloud, CheckCircle2, ArrowRight, Image as ImageIcon, FileText } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ReferenceModal() {
  const { isReferenceModalOpen, setIsReferenceModalOpen } = useApp();

  const [fileName, setFileName] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isReferenceModalOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  const handleClose = () => {
    setIsReferenceModalOpen(false);
    setSubmitted(false);
    setFileName(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div
          onClick={handleClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        />

        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-slate-200">
          <div className="bg-[#071e3d] p-6 text-white flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#0284c7]">
                Matching Service
              </span>
              <h3 className="text-xl font-bold font-serif-heading">
                Share Your Requirement
              </h3>
            </div>
            <button
              onClick={handleClose}
              className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  Reference Received!
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our surface matching team is reviewing your reference image/specifications. We will contact you via WhatsApp/Email with the closest Starlam laminate codes shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleClose}
                    className="w-full bg-[#0266c8] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#0b345f] transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Have an architect rendering, competitor sample code, moodboard photo, or site specification? Upload it here and we will identify the exact or closest equivalent from our inventory.
                </p>

                {/* Upload Area */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Upload Reference Image / Drawing / PDF
                  </label>
                  <label className="border-2 border-dashed border-slate-300 hover:border-[#0266c8] rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer bg-slate-50 hover:bg-[#f0f6fc] transition-colors group">
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-[#0266c8] transition-colors mb-2" />
                    {fileName ? (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                        <FileText className="w-4 h-4" />
                        <span>{fileName}</span>
                      </div>
                    ) : (
                      <>
                        <span className="text-xs font-medium text-slate-700">
                          Click to select or drag & drop file
                        </span>
                        <span className="text-[11px] text-slate-400 mt-1">
                          PNG, JPG, PDF up to 25MB
                        </span>
                      </>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. David Miller"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      WhatsApp / Phone *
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
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="architect@designstudio.ae"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Description & Target Application
                  </label>
                  <textarea
                    rows={3}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="e.g. Looking for a warm matte walnut with subtle grain for a master bedroom wardrobe, approx 35 sheets needed..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0266c8] hover:bg-[#0b345f] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    {loading ? "Uploading & Submitting..." : "Send Reference for Matching"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
