"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Heart,
  ArrowLeftRight,
  MapPin,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatEGP } from "@/data/catalog";
import { SHIPPING_ZONES, STORE_BRANCHES } from "@/data/stores";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({ product }: { product: Product }) {
  const {
    locale,
    t,
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
  } = useStore();
  const router = useRouter();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  // For supplements with multiple flavors, start unselected (blurred nutrition facts like mfsupps.com),
  // or auto-select if single variant
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    product.variants.length === 1 ? product.variants[0].id : null
  );
  const [quantity, setQuantity] = useState(1);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [onlyWithImages, setOnlyWithImages] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [localReviews, setLocalReviews] = useState(product.reviews);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 520);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);
  const displayPrice =
    selectedVariant?.salePrice ?? selectedVariant?.price ?? product.salePrice ?? product.price;
  const displayOriginalPrice = selectedVariant?.price ?? product.price;
  const displaySku = selectedVariant?.sku ?? product.sku;
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;

  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  const handleAddToCart = (redirectCheckout = false) => {
    const fallbackVariant = selectedVariant ?? product.variants.find((v) => v.stock > 0);
    if (product.variants.length > 1 && !selectedVariant) {
      // Auto-focus first available variant if user clicks Add without picking
      if (fallbackVariant) setSelectedVariantId(fallbackVariant.id);
    }
    const chosen = selectedVariant ?? fallbackVariant;
    addToCart({
      productId: product.id,
      variantId: chosen?.id,
      slug: product.slug,
      name: product.name,
      variantLabel: chosen?.label,
      image: product.images[0],
      unitPrice: chosen?.salePrice ?? chosen?.price ?? displayPrice,
      originalPrice: chosen?.price ?? product.price,
      quantity,
      vertical: product.vertical,
    });
    if (redirectCheckout) {
      router.push("/checkout");
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    setLocalReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewName,
        rating: reviewRating,
        date: new Date().toISOString().slice(0, 10),
        verifiedPurchase: true,
        variantLabel: selectedVariant?.label[locale],
        comment: { en: reviewComment, ar: reviewComment },
      },
      ...prev,
    ]);
    setReviewName("");
    setReviewComment("");
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.vertical === product.vertical || p.categorySlug === product.categorySlug)
  ).slice(0, 4);

  // Active nutrition / macros / equipment specs
  const activeNutrition =
    selectedVariant?.nutritionFacts ??
    product.variants[0]?.nutritionFacts ??
    product.defaultNutrition;
  const isNutritionBlurred =
    product.vertical === "supplements" && product.variants.length > 1 && !selectedVariant;

  const activeMacros =
    selectedVariant?.mealMacros ?? product.variants[0]?.mealMacros ?? product.defaultMacros;
  const activeEquipSpecs =
    selectedVariant?.equipmentSpecs ??
    product.variants[0]?.equipmentSpecs ??
    product.defaultEquipmentSpecs;

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#888888]">
        <Link href="/" className="hover:text-[#0B7A2F]">
          {locale === "ar" ? "الرئيسية" : "Home"}
        </Link>
        <span>»</span>
        <Link href="/shop" className="hover:text-[#0B7A2F]">
          {t.navShop}
        </Link>
        <span>»</span>
        <Link
          href={`/shop?category=${product.categorySlug}`}
          className="hover:text-[#0B7A2F]"
        >
          {product.categoryName[locale]}
        </Link>
        <span>»</span>
        <span className="font-bold text-[#151515]">{product.name[locale]}</span>
      </nav>

      {/* 3-Column Above-the-Fold Layout (matching mfsupps.com) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Column 1: Gallery Slider (4 cols) */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <div className="flex gap-2 sm:flex-col">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  className={`h-16 w-16 overflow-hidden rounded-xl border-2 bg-[#F3F8F1] p-1 transition ${
                    activeImageIdx === i ? "border-[#0B7A2F]" : "border-[#E8E8E8]"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
            <div className="relative flex-1 aspect-square overflow-hidden rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-6">
              {product.discountPercent && (
                <span className="absolute start-4 top-4 rounded-full bg-[#24D800] px-3 py-1 text-xs font-extrabold text-[#0B3D1C] shadow-sm">
                  -{product.discountPercent}%
                </span>
              )}
              <img
                src={product.images[activeImageIdx]}
                alt={product.name[locale]}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Column 2: Core Buy Box (5 cols) */}
        <div className="space-y-4 md:col-span-7 lg:col-span-5">
          <div className="flex items-center justify-between text-xs">
            <Link
              href={`/shop?brand=${product.brandSlug}`}
              className="rounded-full bg-[#F3F8F1] px-3 py-1 font-extrabold text-[#0B7A2F]"
            >
              {product.brandName}
            </Link>
            <span className="text-[#888888]">
              {t.sku}: <strong className="text-[#151515]">{displaySku}</strong>
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold leading-snug text-[#151515]">
            {product.name[locale]}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-[#E8E8E8]"
                  }`}
                />
              ))}
            </div>
            <span className="font-bold text-[#151515]">{product.rating.toFixed(1)}</span>
            <span className="text-[#888888]">
              ({localReviews.length} {locale === "ar" ? "تقييم" : "reviews"})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            {displayOriginalPrice > displayPrice && (
              <span className="text-base text-[#888888] line-through">
                {formatEGP(displayOriginalPrice, locale)}
              </span>
            )}
            <span className="text-2xl sm:text-3xl font-black text-[#0B7A2F]">
              {formatEGP(displayPrice, locale)}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#464646]">
            {product.shortDescription[locale]}
          </p>

          {/* Payment Methods Strip */}
          <div className="rounded-xl border border-[#E8E8E8] bg-[#F4F4F4] p-3">
            <p className="mb-2 text-[11px] font-bold uppercase text-[#888888]">
              {locale === "ar" ? "طرق الدفع والتقسيط المتاحة:" : "Payment Methods & 0% Installments:"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Apple Pay", "valU", "Sympl", "Souhoola", "Meeza", "VISA", "Mastercard"].map(
                (pm) => (
                  <span
                    key={pm}
                    className="rounded border border-[#E8E8E8] bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#0B3D1C]"
                  >
                    {pm}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Variant Selector */}
          {product.variants.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold text-[#151515]">
                  {product.vertical === "healthy_meals"
                    ? locale === "ar"
                      ? "حجم الوجبة:"
                      : "Portion Size:"
                    : product.vertical === "equipment"
                    ? locale === "ar"
                      ? "الوزن / الخيار:"
                      : "Weight / Option:"
                    : locale === "ar"
                    ? "النكهة / الحجم:"
                    : "Flavor / Option:"}{" "}
                  <span className="text-[#0B7A2F]">
                    {selectedVariant ? selectedVariant.label[locale] : ""}
                  </span>
                </span>
                {selectedVariant && product.variants.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSelectedVariantId(null)}
                    className="text-xs font-bold text-[#888888] underline hover:text-red-600"
                  >
                    {t.clearSelection}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const out = variant.stock <= 0;
                  const active = selectedVariantId === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={out}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                        out
                          ? "cursor-not-allowed border-[#E8E8E8] bg-[#F4F4F4] text-[#888888] line-through opacity-60"
                          : active
                          ? "border-[#0B7A2F] bg-[#0B3D1C] text-white shadow-sm"
                          : "border-[#E8E8E8] bg-white text-[#151515] hover:border-[#0B7A2F]"
                      }`}
                    >
                      {variant.swatchColor && (
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: variant.swatchColor }}
                        />
                      )}
                      <span>{variant.label[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stock Status */}
          <div className="flex items-center gap-2 text-xs font-bold">
            {currentStock > 0 ? (
              <span className="inline-flex items-center gap-1 text-[#0B7A2F]">
                <Check className="h-4 w-4" />
                {t.inStock} ({currentStock})
              </span>
            ) : (
              <span className="text-red-600">{t.outOfStock}</span>
            )}
          </div>

          {/* Quantity + Add to Cart + Buy Now */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="flex items-center rounded-full border border-[#E8E8E8] bg-[#F4F4F4] px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-[#151515] hover:text-[#0B7A2F]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-extrabold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 text-[#151515] hover:text-[#0B7A2F]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={currentStock <= 0}
              onClick={() => handleAddToCart(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0B7A2F] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#0B3D1C] disabled:opacity-50"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{t.addToCart}</span>
            </button>

            <button
              type="button"
              disabled={currentStock <= 0}
              onClick={() => handleAddToCart(true)}
              className="flex items-center justify-center gap-1.5 rounded-full bg-[#151515] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#0B3D1C] disabled:opacity-50"
            >
              <Zap className="h-4 w-4 text-[#24D800]" />
              <span>{t.buyNow}</span>
            </button>
          </div>

          {/* Full-width bright-green Check Availability In Stores */}
          <button
            type="button"
            onClick={() => setStoreModalOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#24D800] py-3 text-xs sm:text-sm font-extrabold text-[#0B3D1C] shadow-sm transition hover:bg-[#0B7A2F] hover:text-white"
          >
            <MapPin className="h-4 w-4" />
            <span>{t.checkStoreAvailability}</span>
          </button>

          {/* Wishlist, Compare & Share */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E8] pt-3 text-xs font-bold text-[#464646]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex items-center gap-1.5 ${
                  wishlisted ? "text-red-600" : "hover:text-[#0B7A2F]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                <span>{wishlisted ? t.removeFromWishlist : t.addToWishlist}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`inline-flex items-center gap-1.5 ${
                  compared ? "text-[#0B7A2F]" : "hover:text-[#0B7A2F]"
                }`}
              >
                <ArrowLeftRight className="h-4 w-4" />
                <span>{t.addToCompare}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: product.name[locale], url: window.location.href }).catch(() => {});
                }
              }}
              className="inline-flex items-center gap-1 hover:text-[#0B7A2F]"
            >
              <Share2 className="h-4 w-4" />
              <span>{t.share}</span>
            </button>
          </div>
        </div>

        {/* Column 3: Interactive Nutrition Facts / Meal Macros / Equipment Specs (3 cols) */}
        <div className="md:col-span-12 lg:col-span-3">
          {product.vertical === "supplements" && activeNutrition && (
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#151515] bg-white p-5 shadow-sm">
              <div className="border-b-4 border-[#151515] pb-2">
                <h2 className="text-xl font-black uppercase text-[#151515]">
                  {t.nutritionFactsTitle}
                </h2>
                <p className="text-xs font-bold text-[#464646]">
                  {t.servingSize}: {activeNutrition.servingSize}
                </p>
                <p className="text-xs font-bold text-[#0B7A2F]">
                  {t.servingsPerContainer}: {activeNutrition.servingsPerContainer}
                </p>
              </div>

              <div className={`mt-3 transition duration-300 ${isNutritionBlurred ? "blur-sm select-none" : ""}`}>
                <div className="grid grid-cols-12 border-b-2 border-[#151515] pb-1 text-[10px] font-extrabold uppercase text-[#151515]">
                  <span className="col-span-6">{locale === "ar" ? "العنصر" : "Nutrient"}</span>
                  <span className="col-span-3 text-end">{t.per100g}</span>
                  <span className="col-span-3 text-end">{t.perServing}</span>
                </div>
                <div className="divide-y divide-[#E8E8E8]">
                  {activeNutrition.rows.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 py-1.5 text-[11px]">
                      <span className="col-span-6 font-bold text-[#151515]">
                        {row.nutrient[locale]}
                      </span>
                      <span className="col-span-3 text-end text-[#464646]">
                        {row.per100g}
                      </span>
                      <span className="col-span-3 text-end font-extrabold text-[#0B7A2F]">
                        {row.perServing}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 border-t-2 border-[#151515] pt-2 text-[11px] leading-relaxed text-[#464646]">
                  <strong className="text-[#151515]">{t.ingredients}: </strong>
                  {activeNutrition.ingredients[locale]}
                </div>
              </div>

              {isNutritionBlurred && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/60 p-4 text-center backdrop-blur-[2px]">
                  <div className="rounded-2xl bg-[#0B3D1C] p-4 text-xs font-bold text-white shadow-xl">
                    {t.chooseVariantForNutrition}
                  </div>
                </div>
              )}
            </div>
          )}

          {product.vertical === "healthy_meals" && activeMacros && (
            <div className="rounded-3xl border-2 border-[#0B7A2F] bg-[#F3F8F1] p-5 shadow-sm">
              <div className="mb-3 border-b border-[#0B7A2F]/25 pb-2">
                <span className="inline-block rounded-full bg-[#24D800] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B3D1C]">
                  {activeMacros.portionWeight}
                </span>
                <h2 className="mt-1 text-lg font-black text-[#0B3D1C]">{t.macrosTitle}</h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
                  <p className="text-[11px] text-[#888888]">{t.calories}</p>
                  <p className="text-xl font-black text-[#151515]">{activeMacros.calories} kcal</p>
                </div>
                <div className="rounded-2xl bg-[#0B3D1C] p-3 text-center text-white shadow-sm">
                  <p className="text-[11px] text-[#24D800]">{t.protein}</p>
                  <p className="text-xl font-black">{activeMacros.proteinGrams}g</p>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
                  <p className="text-[11px] text-[#888888]">{t.carbs}</p>
                  <p className="text-lg font-extrabold text-[#151515]">{activeMacros.carbsGrams}g</p>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
                  <p className="text-[11px] text-[#888888]">{t.fats}</p>
                  <p className="text-lg font-extrabold text-[#151515]">{activeMacros.fatsGrams}g</p>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#464646]">
                <p>
                  <strong className="text-[#151515]">{t.fiber}:</strong> {activeMacros.fiberGrams}g
                </p>
                <p>
                  <strong className="text-[#151515]">{t.allergens}:</strong>{" "}
                  {activeMacros.allergens[locale]}
                </p>
                <p className="rounded-xl bg-white p-2.5 text-[11px]">
                  <strong className="block text-[#0B7A2F]">{t.heatingInstructions}:</strong>
                  {activeMacros.heatingInstructions[locale]}
                </p>
                <p className="text-[11px] leading-relaxed">
                  <strong className="text-[#151515]">{t.ingredients}:</strong>{" "}
                  {activeMacros.ingredients[locale]}
                </p>
              </div>
            </div>
          )}

          {product.vertical === "equipment" && activeEquipSpecs && (
            <div className="rounded-3xl border-2 border-[#151515] bg-[#F4F4F4] p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2 border-b border-[#E8E8E8] pb-2">
                <ShieldCheck className="h-5 w-5 text-[#0B7A2F]" />
                <h2 className="text-base font-black uppercase text-[#151515]">
                  {t.equipmentSpecsTitle}
                </h2>
              </div>
              <dl className="space-y-2.5 text-xs">
                <div className="rounded-xl bg-white p-2.5">
                  <dt className="font-bold text-[#888888]">{t.material}</dt>
                  <dd className="font-extrabold text-[#151515]">
                    {activeEquipSpecs.material[locale]}
                  </dd>
                </div>
                <div className="rounded-xl bg-white p-2.5">
                  <dt className="font-bold text-[#888888]">{t.dimensions}</dt>
                  <dd className="font-extrabold text-[#151515]">
                    {activeEquipSpecs.dimensions}
                  </dd>
                </div>
                <div className="rounded-xl bg-white p-2.5">
                  <dt className="font-bold text-[#888888]">{t.weightCapacity}</dt>
                  <dd className="font-extrabold text-[#0B7A2F]">
                    {activeEquipSpecs.weightOrCapacity}
                  </dd>
                </div>
                <div className="rounded-xl bg-white p-2.5">
                  <dt className="font-bold text-[#888888]">{t.warranty}</dt>
                  <dd className="font-extrabold text-[#151515]">
                    {activeEquipSpecs.warranty[locale]}
                  </dd>
                </div>
                <div className="rounded-xl bg-white p-2.5">
                  <dt className="font-bold text-[#888888]">{t.includedAccessories}</dt>
                  <dd className="font-semibold text-[#464646]">
                    {activeEquipSpecs.includedAccessories[locale]}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Lower Details: Description, Delivery Rates & Specification Table */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#E8E8E8] bg-white p-6">
            <h2 className="mb-3 text-lg font-extrabold text-[#151515]">{t.description}</h2>
            <p className="text-sm leading-relaxed text-[#464646]">
              {product.description[locale]}
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8E8E8] bg-white p-6">
            <h2 className="mb-4 text-lg font-extrabold text-[#151515]">
              {t.specifications}
            </h2>
            <div className="divide-y divide-[#F4F4F4] text-sm">
              {[
                { label: locale === "ar" ? "البراند" : "Brand", value: product.brandName },
                {
                  label: t.origin,
                  value: `${product.originFlag} ${product.originName[locale]}`,
                },
                {
                  label: locale === "ar" ? "الشكل / الخامة" : "Formation",
                  value: product.formation?.[locale] ?? "—",
                },
                {
                  label: locale === "ar" ? "عدد الحصص / المقاس" : "Serving",
                  value: product.serving ?? "—",
                },
                {
                  label: locale === "ar" ? "الوزن" : "Weight",
                  value: product.weight ?? "—",
                },
                {
                  label: locale === "ar" ? "الباركود" : "Barcode",
                  value: product.barcode ?? "—",
                },
              ].map((spec) => (
                <div key={spec.label} className="flex justify-between py-2.5">
                  <span className="font-bold text-[#888888]">{spec.label}</span>
                  <span className="font-extrabold text-[#151515]">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Delivery & Shipping Rates Box (exact mfsupps.com zones) */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Truck className="h-5 w-5 text-[#0B7A2F]" />
              <h2 className="text-lg font-extrabold text-[#0B3D1C]">
                {t.deliveryShippingRates}
              </h2>
            </div>
            <div className="divide-y divide-[#E8E8E8] rounded-2xl bg-white px-4">
              {SHIPPING_ZONES.map((zone) => (
                <div key={zone.id} className="flex items-center justify-between py-3 text-xs">
                  <div>
                    <p className="font-extrabold text-[#151515]">{zone.name[locale]}</p>
                    <p className="text-[#888888]">{zone.eta[locale]}</p>
                  </div>
                  <span className="rounded-full bg-[#F3F8F1] px-3 py-1 font-extrabold text-[#0B7A2F]">
                    {zone.fee === 0
                      ? locale === "ar"
                        ? "مجاني"
                        : "Free"
                      : formatEGP(zone.fee, locale)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1 text-xs font-bold text-[#0B3D1C]">
              <p>✓ {t.freeShippingNote}</p>
              <p>✓ {t.freeReturnsNote}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-12 rounded-3xl border border-[#E8E8E8] bg-white p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E8E8] pb-4">
          <h2 className="text-lg font-extrabold text-[#151515]">
            {t.customerReviews} ({localReviews.length})
          </h2>
          <label className="flex items-center gap-2 text-xs font-bold text-[#464646] cursor-pointer">
            <input
              type="checkbox"
              checked={onlyWithImages}
              onChange={(e) => setOnlyWithImages(e.target.checked)}
              className="accent-[#0B7A2F]"
            />
            <span>{t.onlyWithImages}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {localReviews
              .filter((r) => (!onlyWithImages ? true : Boolean(r.images?.length)))
              .map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[#E8E8E8] bg-[#F4F4F4]/50 p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-extrabold text-[#151515]">{rev.author}</p>
                      <p className="text-[11px] text-[#888888]">
                        {rev.date}
                        {rev.variantLabel ? ` • ${rev.variantLabel}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#464646]">
                    {rev.comment[locale]}
                  </p>
                </div>
              ))}
            {localReviews.length === 0 && (
              <p className="text-xs text-[#888888]">
                {locale === "ar"
                  ? "كن أول من يضيف تقييماً لهذا المنتج!"
                  : "Be the first athlete to review this product!"}
              </p>
            )}
          </div>

          {/* Write a Review Form */}
          <form
            onSubmit={handleSubmitReview}
            className="space-y-3 rounded-2xl bg-[#F3F8F1] p-5 lg:col-span-5"
          >
            <h3 className="text-sm font-extrabold text-[#0B3D1C]">{t.writeReview}</h3>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  className="p-0.5"
                >
                  <Star
                    className={`h-5 w-5 ${
                      star <= reviewRating
                        ? "fill-amber-400 text-amber-400"
                        : "text-[#888888]"
                    }`}
                  />
                </button>
              ))}
            </div>
            <input
              type="text"
              required
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              placeholder={locale === "ar" ? "اسمك" : "Your Name"}
              className="w-full rounded-xl border border-[#E8E8E8] bg-white px-3 py-2 text-xs focus:border-[#0B7A2F] focus:outline-none"
            />
            <textarea
              required
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder={locale === "ar" ? "شاركنا تجربتك..." : "Share your experience..."}
              className="w-full rounded-xl border border-[#E8E8E8] bg-white px-3 py-2 text-xs focus:border-[#0B7A2F] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#0B7A2F] py-2.5 text-xs font-bold text-white transition hover:bg-[#0B3D1C]"
            >
              {t.writeReview}
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-xl font-extrabold uppercase text-[#151515]">
            {t.youMayBeInterested}
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Store Availability Modal with Smooth Fade & Scale */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-250 ${
          storeModalOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!storeModalOpen}
      >
        <div
          className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
          onClick={() => setStoreModalOpen(false)}
        />
        <div
          className={`relative z-10 max-h-[85vh] w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl transition-all duration-250 ease-out ${
            storeModalOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between bg-[#0B3D1C] px-5 py-4 text-white">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#24D800]" />
              <h3 className="text-sm font-extrabold">{t.checkStoreAvailability}</h3>
            </div>
            <button
              type="button"
              onClick={() => setStoreModalOpen(false)}
              className="rounded-full p-1 text-white/80 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="max-h-[65vh] divide-y divide-[#F4F4F4] overflow-y-auto p-5">
            {STORE_BRANCHES.map((branch) => {
              const stockEntry = product.branchStock.find(
                (b) => b.branchId === branch.id
              );
              const available = stockEntry && stockEntry.inStock;
              return (
                <div
                  key={branch.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-sm font-extrabold text-[#151515]">
                      {branch.name[locale]}
                    </p>
                    <p className="text-xs text-[#888888]">{branch.address[locale]}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold ${
                      available
                        ? "bg-[#F3F8F1] text-[#0B7A2F]"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {available
                      ? `${t.inStock} (${stockEntry.quantity})`
                      : t.outOfStock}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Quick-Buy Bar */}
      {showStickyBar && (
        <div className="fixed inset-x-0 bottom-14 md:bottom-0 z-30 border-t border-[#E8E8E8] bg-white/95 px-4 py-2.5 shadow-2xl backdrop-blur-md lg:ps-20">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.images[0]}
                alt={product.name[locale]}
                className="h-10 w-10 rounded-lg bg-[#F3F8F1] object-contain p-1"
              />
              <div className="min-w-0">
                <p className="truncate text-xs sm:text-sm font-extrabold text-[#151515]">
                  {product.name[locale]}
                </p>
                <p className="text-xs font-extrabold text-[#0B7A2F]">
                  {formatEGP(displayPrice, locale)}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={currentStock <= 0}
              onClick={() => handleAddToCart(false)}
              className="shrink-0 rounded-full bg-[#0B7A2F] px-5 py-2 text-xs font-extrabold text-white transition hover:bg-[#0B3D1C]"
            >
              {t.addToCart}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
