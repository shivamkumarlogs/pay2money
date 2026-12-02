import React from "react";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="bg-white pt-12 pb-6 sm:pt-16 sm:pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center space-y-7">
        <h1 className="text-4xl sm:text-5xl font-black text-brand-primary tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Your Financial Goals,{" "}<span className="text-brand-accent">Our Priority</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          Discover the right loan for your needs through India&apos;s trusted
          banks and NBFCs, backed by an effortless application, clear terms, and
          dedicated guidance.
        </p>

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
            Calculate EMI
          </Button>
        </div>
      </div>
    </section>
  );
}
