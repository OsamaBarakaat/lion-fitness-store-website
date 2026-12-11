import React from "react";

export function LionLogo({
  compact = false,
  markTarget = false,
  showSlogan = true,
}: {
  compact?: boolean;
  markTarget?: boolean;
  showSlogan?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        data-header-logo-icon={markTarget ? "true" : undefined}
        className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-xl ring-2 ring-[#D9FF00]/80 shadow-sm bg-[#D9FF00]"
      >
        <img
          src="/images/logo.jpg"
          alt="Lion Fitness Store Logo"
          className="h-full w-full object-cover"
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] sm:text-[17px] font-extrabold tracking-wide text-white uppercase whitespace-nowrap">
            LION <span className="text-[#D9FF00]">FITNESS</span>
          </span>
          {showSlogan && (
            <span className="text-[9.5px] font-bold tracking-[0.18em] text-[#D9FF00]/85 uppercase mt-0.5 whitespace-nowrap">
              EAT. TRAIN. ROAR.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
