import React from "react";
import {
  Flame,
  Zap,
  Dumbbell,
  Bolt,
  Atom,
  TrendingUp,
  UtensilsCrossed,
  Award,
  Scale,
  HeartPulse,
  Package,
} from "lucide-react";
import { Category } from "@/types/store";

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Flame":
      return <Flame className={className} strokeWidth={1.7} />;
    case "Zap":
      return <Zap className={className} strokeWidth={1.7} />;
    case "Dumbbell":
      return <Dumbbell className={className} strokeWidth={1.7} />;
    case "Bolt":
      return <Bolt className={className} strokeWidth={1.7} />;
    case "Atom":
      return <Atom className={className} strokeWidth={1.7} />;
    case "TrendingUp":
      return <TrendingUp className={className} strokeWidth={1.7} />;
    case "UtensilsCrossed":
      return <UtensilsCrossed className={className} strokeWidth={1.7} />;
    case "Award":
      return <Award className={className} strokeWidth={1.7} />;
    case "Scale":
      return <Scale className={className} strokeWidth={1.7} />;
    case "HeartPulse":
      return <HeartPulse className={className} strokeWidth={1.7} />;
    default:
      return <Package className={className} strokeWidth={1.7} />;
  }
}

/** Single unified icon renderer used across closed rail, expanded sidebar, and mobile drawer */
export function CategoryGraphic({
  category,
  locale,
  size = "md",
}: {
  category: Category;
  locale: "en" | "ar";
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  if (category.railIconImage) {
    return (
      <img
        src={category.railIconImage}
        alt={category.name[locale]}
        className={`${dim} shrink-0 object-contain`}
      />
    );
  }
  return <CategoryIcon name={category.iconName} className={`${dim} shrink-0 text-[#151515]`} />;
}
