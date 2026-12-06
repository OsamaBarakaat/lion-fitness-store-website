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
  } = useStore();

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const freeProgress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end overflow-hidden transition-opacity duration-300 ${
        isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={closeCart}
      />
      <div
        className={`relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen
            ? "translate-x-0"
            : dir === "rtl"
            ? "-translate-x-full"
            : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E8E8] bg-[#0B3D1C] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#24D800]" />
            <h2 className="text-base font-bold">{t.shoppingCart}</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {cart.length > 0 && (
          <div className="border-b border-[#E8E8E8] bg-[#F3F8F1] px-5 py-3">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-[#0B3D1C]">
              <Truck className="h-4 w-4 text-[#0B7A2F]" />
              {remainingForFree === 0 ? (
                <span>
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
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8E8E8]">
              <div
                className="h-full rounded-full bg-[#24D800] transition-all duration-300"
                style={{ width: `${freeProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F8F1] text-[#0B7A2F]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="mb-4 text-sm font-medium text-[#888888]">{t.emptyCart}</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="rounded-full bg-[#0B7A2F] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0B3D1C]"
              >
                {t.continueShopping}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId ?? "default"}`}
                  className="flex gap-3 rounded-xl border border-[#E8E8E8] p-3"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="h-20 w-20 shrink-0 rounded-lg bg-[#F3F8F1] p-1"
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
                        className="line-clamp-2 text-xs font-bold text-[#151515] hover:text-[#0B7A2F]"
                      >
                        {item.name[locale]}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-[#888888] hover:text-red-600"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#888888]">
                        {item.variantLabel[locale]}
                      </p>
                    )}
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-[#E8E8E8] bg-[#F4F4F4]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(
                              item.productId,
                              item.variantId,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 text-[#464646] hover:text-[#0B7A2F]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#151515]">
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
                          className="p-1.5 text-[#464646] hover:text-[#0B7A2F]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-[#0B7A2F]">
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
          <div className="border-t border-[#E8E8E8] bg-[#F4F4F4] p-5 space-y-3">
            <div className="flex items-center justify-between text-base font-extrabold text-[#151515]">
              <span>{t.subtotal}:</span>
              <span className="text-[#0B7A2F]">{formatEGP(cartSubtotal, locale)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="rounded-full border-2 border-[#0B3D1C] bg-white py-2.5 text-center text-xs font-bold text-[#0B3D1C] transition hover:bg-[#0B3D1C] hover:text-white"
              >
                {t.viewCart}
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="rounded-full bg-[#0B7A2F] py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#0B3D1C]"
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
