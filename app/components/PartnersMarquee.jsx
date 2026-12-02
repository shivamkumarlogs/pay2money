import React from "react";

const BANK_PARTNERS = [
  { name: "HDFC Bank", logo: "/images/partners/hdfc.svg" },
  { name: "ICICI Bank", logo: "/images/partners/icici.svg" },
  { name: "Axis Bank", logo: "/images/partners/axis.svg" },
  { name: "Kotak Mahindra Bank", logo: "/images/partners/kotak.svg" },
  { name: "IDFC FIRST Bank", logo: "/images/partners/idfc.svg" },
  { name: "IndusInd Bank", logo: "/images/partners/indusind.svg" },
  { name: "Yes Bank", logo: "/images/partners/yes.svg" },
  { name: "Federal Bank", logo: "/images/partners/federal.svg" },
  { name: "RBL Bank", logo: "/images/partners/rbl.svg" },
  { name: "Bandhan Bank", logo: "/images/partners/bandhan.webp" },
  { name: "IDBI Bank", logo: "/images/partners/idbi.svg" },
  { name: "South Indian Bank", logo: "/images/partners/south-indian.webp" },
];

export default function PartnersMarquee() {
  const marqueeItems = [...BANK_PARTNERS, ...BANK_PARTNERS];

  return (
    <section
      id="partners"
      className="py-14 sm:py-20 bg-white overflow-hidden select-none"
    >
      <style>{`
        @keyframes partnersMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .partners-marquee-track {
          display: flex;
          width: max-content;
          animation: partnersMarquee 36s linear infinite;
          will-change: transform;
        }
        .partners-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-4xl mx-auto text-center space-y-4 mb-10 sm:mb-14 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-4xl font-black text-brand-primary tracking-tight leading-[1.15]">
          Financing Partners
        </h2>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          India&apos;s leading scheduled commercial banks and RBI-registered NBFCs.
        </p>
      </div>

      <div className="flex">
        <div className="partners-marquee-track flex gap-3.5 sm:gap-4 pl-4 sm:pl-6">
          {marqueeItems.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="w-48 sm:w-56 h-20 sm:h-22 px-6 py-4 rounded-2xl bg-white border border-slate-200/80 shrink-0 flex items-center justify-center"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={40}
                loading="lazy"
                decoding="async"
                className="max-h-9 sm:max-h-10 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
