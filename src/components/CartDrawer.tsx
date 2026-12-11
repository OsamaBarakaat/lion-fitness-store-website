"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD } from "@/data/stores";

export function CartDrawer() {
  const {
    locale,
    dir,
    t,
    cart,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateCartQty,
    removeFromCart,
    siteSettings,
  } = useStore();

  const freeThreshold =
    siteSettings.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;
  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);
  const freeProgress = Math.min(100, (cartSubtotal / freeThreshold) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end overflow-hidden transition-opacity duration-300 ${
        isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={closeCart}
      />
      <div
        className={`relative z-10 flex h-full w-full max-w-md flex-col border-s border-[#1E2A1E] bg-[#0B0F0B] text-white shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen
            ? "translate-x-0"
            : dir === "rtl"
            ? "-translate-x-full"
            : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E2A1E] bg-[#111611] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#D9FF00]" />
            <h2 className="text-base font-bold">{t.shoppingCart}</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-1 text-[#94A394] hover:bg-white/10 hover:text-white"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {cart.length > 0 && (
          <div className="border-b border-[#1E2A1E] bg-[#121912] px-5 py-3">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-white">
              <Truck className="h-4 w-4 text-[#D9FF00]" />
              {remainingForFree === 0 ? (
                <span className="text-[#D9FF00]">
                  {locale === "ar"
                    ? "مبروك! حصلت على شحن مجاني!"
                    : "Congrats! You unlocked FREE shipping!"}
                </span>
              ) : (
                <span>
                  {locale === "ar"
                    ? `أضف ${formatEGP(remainingForFree, locale)} للشحن المجاني`
                    : `Add ${formatEGP(remainingForFree, locale)} more for FREE shipping`}
                </span>
              )}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1F2B1F]">
              <div
                className="h-full rounded-full bg-[#D9FF00] transition-all duration-300"
                style={{ width: `${freeProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#161F16] text-[#D9FF00]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="mb-4 text-sm font-medium text-[#94A394]">{t.emptyCart}</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="rounded-full bg-[#D9FF00] px-6 py-2.5 text-sm font-black text-[#070A07] transition hover:bg-white"
              >
                {t.continueShopping}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId ?? "default"}`}
                  className="flex gap-3 rounded-xl border border-[#1E2A1E] bg-[#111611] p-3"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="h-20 w-20 shrink-0 rounded-lg bg-[#172017] p-1.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name[locale]}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="line-clamp-2 text-xs font-bold text-white hover:text-[#D9FF00]"
                      >
                        {item.name[locale]}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-[#94A394] hover:text-red-400"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#94A394]">
                        {item.variantLabel[locale]}
                      </p>
                    )}
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-[#243424] bg-[#0B100B]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(
                              item.productId,
                              item.variantId,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 text-[#94A394] hover:text-[#D9FF00]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(
                              item.productId,
                              item.variantId,
                              item.quantity + 1
                            )
                          }
                          className="p-1.5 text-[#94A394] hover:text-[#D9FF00]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-[#D9FF00]">
                        {formatEGP(item.unitPrice * item.quantity, locale)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#1E2A1E] bg-[#111611] p-5 space-y-3">
            <div className="flex items-center justify-between text-base font-extrabold text-white">
              <span>{t.subtotal}:</span>
              <span className="text-[#D9FF00]">{formatEGP(cartSubtotal, locale)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="rounded-full border border-[#2A3B2A] bg-[#0B100B] py-2.5 text-center text-xs font-bold text-white transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
              >
                {t.viewCart}
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="rounded-full bg-[#D9FF00] py-2.5 text-center text-xs font-black text-[#070A07] transition hover:bg-white"
              >
                {t.checkout}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
