"use client";

import React from "react";
import ProductCard from "./ProductCard";
import {
  LOAN_PRODUCTS as LOAN_CARDS,
  CIBIL_PRODUCTS as CIBIL_CARDS,
  ACCOUNT_PRODUCTS as ACCOUNT_CARDS,
} from "../data/siteData";

export default function ProductGrid() {
  return (
    <section
      id="loans"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Category 1: Loans and Cards Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
        <h2 className="text-2xl sm:text-4xl font-black text-brand-primary tracking-tight leading-[1.15]">
          Loans and Cards
        </h2>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          Simple digital applications with minimal paperwork and instant partner sanctions.
        </p>
      </div>

      {/* Category 1 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-14 sm:mb-16">
        {LOAN_CARDS.map((card, idx) => (
          <ProductCard key={card.id || idx} card={card} />
        ))}
      </div>

      {/* Category 2: CIBIL Score & Financial Tools Header */}
      <div id="cibil" className="mb-14 sm:mb-16">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-black text-brand-primary tracking-tight leading-[1.15]">
            CIBIL Score and Credit Tools
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Free credit assessment tools to monitor and build your financial health.
          </p>
        </div>

        {/* Category 2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CIBIL_CARDS.map((card, idx) => (
            <ProductCard key={card.id || idx} card={card} />
          ))}
        </div>
      </div>

      {/* Category 3: Savings & Investment Accounts Header */}
      <div id="accounts">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-black text-brand-primary tracking-tight leading-[1.15]">
            Savings and Investment Accounts
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Digital savings accounts, zero-AMC demat accounts, and high-yield fixed deposits.
          </p>
        </div>

        {/* Category 3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ACCOUNT_CARDS.map((card, idx) => (
            <ProductCard key={card.id || idx} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
