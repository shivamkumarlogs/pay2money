"use client";

import React from "react";
import {
  Zap,
  BadgePercent,
  Wallet,
  Smartphone,
  FileText,
  Calendar,
  Gauge,
} from "lucide-react";

const USP_ITEMS = [
  {
    title: "Instant Approval",
    desc: "Loan Approval in minutes",
    icon: <Zap className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
  {
    title: "Transparent Pricing",
    desc: "Interest rates with clear terms",
    icon: <BadgePercent className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
  {
    title: "Fast Disbursal",
    desc: "Money in your account in minutes",
    icon: <Wallet className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
  {
    title: "100% Digital",
    desc: "No paperwork. No branch visits",
    icon: <Smartphone className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
  {
    title: "Minimal Documentation",
    desc: "Just basic KYC to get started",
    icon: <FileText className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
  {
    title: "Flexible Repayment",
    desc: "Choose your own tenure",
    icon: <Calendar className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
  {
    title: "Zero CIBIL Impact",
    desc: "Soft check with zero score impact",
    icon: <Gauge className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />,
  },
];

export default function UspMarquee() {
  // Triplicate array for a guaranteed seamless, glitch-free continuous loop
  const marqueeItems = [...USP_ITEMS, ...USP_ITEMS, ...USP_ITEMS];

  return (
    <section className="relative py-4 sm:py-6 bg-white overflow-hidden select-none">
      {/* Self-Contained GPU-Accelerated CSS Marquee Animation */}
      <style>{`
        @keyframes smoothMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-33.333%, 0, 0);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: smoothMarquee 28s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>      

      {/* Moving Track */}
      <div className="flex overflow-hidden">
        <div className="marquee-track flex gap-3.5 sm:gap-4 pl-4 sm:pl-6">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="w-56 sm:w-64 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs shrink-0 flex flex-col justify-between"
            >
              <div className="text-brand-accent mb-3.5">
                {item.icon}
              </div>

              <div>
                <h3 className="text-sm font-bold text-brand-primary leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
