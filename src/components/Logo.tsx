import React from "react";

export function LionLogo({
  compact = false,
  markTarget = false,
  showSlogan = true,
  hideIconOnMobile = false,
  variant = "volt",
}: {
  compact?: boolean;
  markTarget?: boolean;
  showSlogan?: boolean;
  hideIconOnMobile?: boolean;
  variant?: "volt" | "dark";
}) {
  const iconSrc =
    variant === "dark" ? "/images/lion-icon-dark.svg" : "/images/lion-icon.svg";

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        data-header-logo-icon={markTarget ? "true" : undefined}
        className={`relative h-9 w-8 sm:h-10 sm:w-9 shrink-0 items-center justify-center ${
          hideIconOnMobile ? "hidden md:flex" : "flex"
        }`}
      >
        <img
          src={iconSrc}
          alt="Lion Fitness Store Logo"
          className="h-full w-full object-contain"
        />
      </div>
      {!compact && (
        <div
          className={`flex flex-col leading-none ${
            hideIconOnMobile ? "items-center md:items-start" : ""
          }`}
        >
          <img
            src="/images/lion-wordmark.svg"
            alt="LiON Fitness Store"
            className="h-7 sm:h-8 w-auto object-contain"
          />
          {showSlogan && (
            <span className="mt-1 text-[9px] font-bold tracking-[0.2em] text-[#D9FF00]/85 uppercase whitespace-nowrap">
              EAT. TRAIN. ROAR.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
