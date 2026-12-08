"use client";

import { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#101214] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto space-y-8">
        
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#aeb3b7]">
            Support & Inquiries
          </span>
          <h1 className="text-3xl font-black text-white font-heading">
            Contact The Engineering Exchange
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7]">
            Have an inquiry regarding company plant bookings or contractor verification? Send our team a message below.
          </p>
        </div>

        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Message Dispatched</h3>
              <p className="text-xs text-[#d1d4d6]">
                Thank you for reaching out. An Engineering Exchange coordinator will respond within 4 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-[#7b2529] text-white text-xs font-bold rounded mt-2"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#d1d4d6] uppercase tracking-wider font-semibold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2.5 text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-[#d1d4d6] uppercase tracking-wider font-semibold mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2.5 text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-[#d1d4d6] uppercase tracking-wider font-semibold mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Outage booking query, contractor verification..."
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2.5 text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-[#d1d4d6] uppercase tracking-wider font-semibold mb-1">
                  Message Details *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2.5 text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-md"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
