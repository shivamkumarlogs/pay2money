"use client";

import React from "react";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="bg-white pt-12 pb-6 sm:pt-16 sm:pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center space-y-7">
        {/* High-Impact Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-primary tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Loans at the <span className="text-brand-accent">Lowest Rates.</span>
        </h1>

        {/* Concise Value Proposition */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          Get personal, home, and business loans through India&apos;s top lending
          partners. Completely digital, zero hidden fees, and fast sanction.
        </p>

        {/* Clean, Polished Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
          <Button
            href="#loans"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            Explore All Loans
          </Button>

          <Button
            href="/emi-calculator"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            Calculate Monthly EMI
          </Button>
        </div>
      </div>
    </section>
  );
}
