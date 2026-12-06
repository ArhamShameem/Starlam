"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { COMPANY } from "@/data/company";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    subject: "Pricing & Stock Availability",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="space-y-16 lg:space-y-20 py-10 lg:py-14 pb-20">
      {/* 1. Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#071e3d] text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          <img
            src="/images/supply-commercial.png"
            alt="Starlam commercial interior"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold tracking-wider uppercase border border-white/15">
              GET IN TOUCH
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold font-serif-heading tracking-tight leading-tight">
              Contact Starlam <br />
              Building Materials
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Reach out via WhatsApp, phone, or email for project pricing, sample requests, stock availability, and dealer enquiries across Dubai and the UAE.
            </p>

            <div className="pt-2">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat Directly on WhatsApp ({COMPANY.whatsapp})</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact Details (Bigger & Clearer) + Location Map + Enquiry Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Bigger Contact Info & Location Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-serif-heading text-slate-900">
                  Dubai Office & Contact
                </h2>
                <p className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">
                  {COMPANY.legalName}
                </p>
              </div>

              <div className="space-y-6 text-sm text-slate-700">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-[#0266c8]/10 text-[#0266c8] shrink-0 mt-0.5">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block text-base">
                      Address
                    </span>
                    <span className="leading-relaxed block mt-1 text-sm sm:text-base text-slate-700">
                      {COMPANY.address}
                    </span>
                    <a
                      href={COMPANY.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0266c8] hover:underline font-semibold inline-flex items-center gap-1 mt-1.5 text-xs sm:text-sm"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Phone Numbers (Bigger) */}
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-[#0266c8]/10 text-[#0266c8] shrink-0 mt-0.5">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block text-base">
                      Phone Numbers
                    </span>
                    <div className="font-mono mt-1 space-y-1 text-base font-bold text-[#071e3d]">
                      <a
                        href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                        className="hover:text-[#0266c8] block"
                      >
                        {COMPANY.phone}
                      </a>
                      <a
                        href={`tel:${COMPANY.phone2.replace(/\s+/g, "")}`}
                        className="hover:text-[#0266c8] block"
                      >
                        {COMPANY.phone2}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp (Bigger & Prominent) */}
                <div className="flex items-start gap-3.5 bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
                  <div className="p-3 rounded-xl bg-emerald-600 text-white shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block text-base">
                      WhatsApp Direct
                    </span>
                    <div className="font-mono mt-0.5 text-lg font-extrabold text-emerald-800">
                      {COMPANY.whatsapp}
                    </div>
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-900 font-bold inline-flex items-center gap-1.5 mt-1 text-sm underline"
                    >
                      <span>Start WhatsApp Chat</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-[#0266c8]/10 text-[#0266c8] shrink-0 mt-0.5">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block text-base">
                      Email
                    </span>
                    <div className="font-mono mt-1 space-y-1 text-sm font-semibold">
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="hover:text-[#0266c8] block break-all"
                      >
                        {COMPANY.email}
                      </a>
                      <a
                        href={`mailto:${COMPANY.secondaryEmail}`}
                        className="hover:text-[#0266c8] block break-all"
                      >
                        {COMPANY.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-[#0266c8]/10 text-[#0266c8] shrink-0 mt-0.5">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block text-base">
                      Business Hours
                    </span>
                    <span className="leading-relaxed block mt-0.5 text-sm text-slate-600">
                      {COMPANY.workingHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Small Embedded Location Map */}
            <div
              id="location-map"
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <MapPin className="w-4 h-4 text-[#0266c8]" />
                  <span>Our Location</span>
                </div>
                <a
                  href={COMPANY.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#0266c8] hover:underline flex items-center gap-1"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full h-64 bg-slate-100">
                <iframe
                  title="Starlam Dubai Location Map"
                  src={COMPANY.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm h-fit">
            <h3 className="text-2xl font-bold font-serif-heading text-slate-900 mb-1">
              Send an Enquiry
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Share your laminate requirements or reach us instantly on WhatsApp for faster response.
            </p>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">
                  Enquiry Sent Successfully!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our Dubai sales team will review your requirements and respond to <strong>{formData.email}</strong> shortly.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-colors inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        company: "",
                        phone: "",
                        email: "",
                        subject: "Pricing & Stock Availability",
                        message: ""
                      });
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company / Workshop Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Company name"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 000 0000"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.ae"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                  >
                    <option value="Pricing & Stock Availability">Pricing & Stock Availability</option>
                    <option value="Sample Request">Sample Request</option>
                    <option value="Dealership & Trade Supply">Dealership & Trade Supply</option>
                    <option value="Other Inquiries">Other Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Requirements / Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specify design codes, finish, sheet quantity, or delivery emirate..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0266c8] focus:bg-white"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-[#0266c8] hover:bg-[#0b345f] text-white py-3.5 rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp Instead</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
