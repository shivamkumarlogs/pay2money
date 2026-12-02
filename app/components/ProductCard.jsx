"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useProductLinks } from "../context/LinksContext";

export default function ProductCard({ card, className = "" }) {
  const { getLink } = useProductLinks();
  const linkInfo = getLink(card.id || card.title, card.gridHref || card.href);

  return (
    <Link
      href={linkInfo.href}
      target={linkInfo.target}
      rel={linkInfo.rel}
      aria-label={
        linkInfo.target === "_blank"
          ? `${card.title} - ${card.desc} (opens in a new tab)`
          : `${card.title} - ${card.desc}`
      }
      className={`group relative flex flex-col justify-between bg-white rounded-2xl p-6 min-h-52.5 sm:min-h-57.5 border border-slate-200/80 hover:border-brand-accent-border shadow-xs hover:shadow-md transition-all overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 ${className}`}
    >
      {/* Top Row: 3D Illustration on left, Circular Arrow on right (appears on hover) */}
      <div className="flex items-start justify-between">
        <div className="w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center shrink-0 relative">
          <Image
            src={card.img}
            alt=""
            aria-hidden="true"
            width={72}
            height={72}
            sizes="72px"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain transform group-hover:scale-108 transition-transform duration-300 drop-shadow-sm select-none"
          />
        </div>

        {/* Top-Right Circular Hover Button */}
        <div
          aria-hidden="true"
          className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 transform translate-y-0 sm:translate-y-1 sm:group-hover:translate-y-0 shadow-xs shrink-0"
        >
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Bottom Row: Title and Simple Subtitle */}
      <div className="mt-6">
        <h3 className="text-base sm:text-lg font-bold text-brand-primary leading-snug">
          {card.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-normal">
          {card.desc}
        </p>
      </div>
    </Link>
  );
}
