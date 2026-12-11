"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  Brand,
  CartItem,
  Category,
  Locale,
  Product,
  StoreBranch,
} from "@/types/store";
import { DICTIONARY } from "@/data/translations";
import { BRANDS, CATEGORIES, PRODUCTS } from "@/data/catalog";
import { STORE_BRANCHES, STORE_INFO, SHIPPING_ZONES } from "@/data/stores";
import {
  API_URL,
  ApiHeroSlide,
  ApiSiteSettings,
  ApiSliderItem,
  mapApiBranch,
  mapApiBrand,
  mapApiCategory,
  mapApiHeroSlide,
  mapApiProduct,
} from "@/lib/backend";

export interface StoreAuthUser {
  id: string;
  email: string;
  fullName?: string | null;
  phone?: string | null;
  avatarUrl?: string | null;
  provider?: string;
  role?: string;
}

interface StoreContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: (typeof DICTIONARY)["en"];
  toggleLocale: () => void;
  setLocale: (loc: Locale) => void;
  // Live Catalog & CMS hydrated from NestJS + Supabase
  products: Product[];
  categories: Category[];
  brands: Brand[];
  branches: StoreBranch[];
  heroSlides: ApiHeroSlide[];
  sliders: ApiSliderItem[];
  siteSettings: ApiSiteSettings;
  catalogReady: boolean;
  // Auth (Email + Google via Supabase)
  authUser: StoreAuthUser | null;
  authLoading: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (
    email: string,
    password: string,
    fullName?: string,
    phone?: string
  ) => Promise<{ requiresEmailConfirmation?: boolean }>;
  updateCustomerPhone: (phone: string) => Promise<void>;
  loginWithOAuth: (provider: "google") => Promise<void>;
  submitForgotPassword: (payload: { email: string; fullName?: string; phone?: string; note?: string }) => Promise<void>;
  logout: () => void;
  // Cart & Storefront UI
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: CartItem) => void;
  updateCartQty: (productId: string, variantId: string | undefined, qty: number) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistProducts: Product[];
  wishlistLoading: boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  isWishlisted: (productId: string) => boolean;
  refreshWishlist: () => Promise<void>;
  compareList: string[];
  toggleCompare: (productId: string) => void;
  isCompared: (productId: string) => boolean;
  isCategoryDrawerOpen: boolean;
  setCategoryDrawerOpen: (open: boolean) => void;
  isAccountDrawerOpen: boolean;
  setAccountDrawerOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  locale: "lion_fitness_locale",
  cart: "lion_fitness_cart",
  wishlist: "lion_fitness_wishlist",
  compare: "lion_fitness_compare",
  token: "lf_access_token",
};

const DEFAULT_SITE_SETTINGS: ApiSiteSettings = {
  storeNameEn: "Lion Fitness Store",
  storeNameAr: "لايون فيتنس ستور",
  slogan: STORE_INFO.slogan,
  phoneDisplay: STORE_INFO.phoneDisplay,
  phoneRaw: STORE_INFO.phoneRaw,
  email: "support@lionfitness.eg",
  locationNameEn: STORE_INFO.locationName,
  locationNameAr: STORE_INFO.locationName,
  mapsUrl: STORE_INFO.mapsUrl,
  whatsappUrl: STORE_INFO.whatsappUrl,
  instagramUrl: STORE_INFO.instagramUrl,
  facebookUrl: STORE_INFO.facebookUrl,
  tiktokUrl: STORE_INFO.tiktokUrl,
  freeShippingThreshold: 4000,
  shippingZones: SHIPPING_ZONES,
  showPreloader: true,
  showHeroCarousel: true,
  showAnnouncementSlider: true,
  announcementSliderSpeed: 38,
  showPromoPosters: true,
  showCategoriesCarousel: true,
  showTopOffers: true,
  showGoalStacks: true,
  showKitchenSpotlight: true,
  showEquipmentSpotlight: true,
  showNewArrivals: true,
  showBrandsSection: true,
  showBranchSection: true,
};

export function StoreProvider({
  children,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [brands, setBrands] = useState<Brand[]>(BRANDS);
  const [branches, setBranches] = useState<StoreBranch[]>(STORE_BRANCHES);
  const [heroSlides, setHeroSlides] = useState<ApiHeroSlide[]>([]);
  const [sliders, setSliders] = useState<ApiSliderItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<ApiSiteSettings>(DEFAULT_SITE_SETTINGS);
  const [catalogReady, setCatalogReady] = useState(false);
  const [authUser, setAuthUser] = useState<StoreAuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCategoryDrawerOpen, setCategoryDrawerOpen] = useState(false);
  const [isAccountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const hasCookie = document.cookie
        .split(";")
        .some((c) => c.trim().startsWith("lf_locale="));
      const savedLocale = localStorage.getItem(STORAGE_KEYS.locale) as Locale | null;
      if (!hasCookie && (savedLocale === "en" || savedLocale === "ar")) {
        setLocaleState(savedLocale);
        document.cookie = `lf_locale=${savedLocale}; path=/; max-age=31536000; SameSite=Lax`;
      }
      const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedCompare = localStorage.getItem(STORAGE_KEYS.compare);
      if (savedCompare) {
        const parsed = JSON.parse(savedCompare);
        if (Array.isArray(parsed)) setCompareList(parsed.slice(0, 2));
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Hydrate live catalog, settings, carousels, sliders & branches from NestJS Backend
  useEffect(() => {
    fetch(`${API_URL}/storefront/home`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products.map(mapApiProduct));
        }
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(data.categories.map(mapApiCategory));
        }
        if (Array.isArray(data.brands) && data.brands.length > 0) {
          setBrands(data.brands.map(mapApiBrand));
        }
        if (Array.isArray(data.branches) && data.branches.length > 0) {
          setBranches(data.branches.map(mapApiBranch));
        }
        if (Array.isArray(data.heroSlides)) {
          setHeroSlides(data.heroSlides.map(mapApiHeroSlide));
        }
        if (Array.isArray(data.sliders)) {
          setSliders(data.sliders);
        }
        if (data.settings) {
          setSiteSettings((prev) => ({
            ...prev,
            ...data.settings,
            shippingZones:
              Array.isArray(data.settings.shippingZones) &&
              data.settings.shippingZones.length > 0
                ? data.settings.shippingZones
                : prev.shippingZones,
          }));
        }
      })
      .catch(() => {
        // Keep static fallback if backend is offline
      })
      .finally(() => {
        setCatalogReady(true);
      });
  }, []);

  // Hydrate Auth Session & handle Google/Facebook OAuth redirect callback
  useEffect(() => {
    const initAuth = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const code = params.get("code");
        if (code) {
          const res = await fetch(`${API_URL}/auth/oauth/exchange`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.session?.access_token) {
              localStorage.setItem(STORAGE_KEYS.token, data.session.access_token);
            }
            if (data?.user) setAuthUser(data.user);
            window.history.replaceState({}, "", window.location.pathname);
            return;
          }
        }

        const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
        const hashToken = hash.get("access_token");
        if (hashToken) {
          localStorage.setItem(STORAGE_KEYS.token, hashToken);
          window.history.replaceState({}, "", window.location.pathname);
        }

        const token = localStorage.getItem(STORAGE_KEYS.token);
        if (token) {
          const res = await fetch(`${API_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            setAuthUser(await res.json());
          } else {
            localStorage.removeItem(STORAGE_KEYS.token);
          }
        }
      } catch {
        // ignore network errors
      } finally {
        setAuthLoading(false);
      }
    };
    initAuth();
  }, []);

  const loginWithEmail = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.message || "Invalid email or password");
    if (data?.session?.access_token) {
      localStorage.setItem(STORAGE_KEYS.token, data.session.access_token);
    }
    setAuthUser(data.user);
  };

  const registerWithEmail = async (
    email: string,
    password: string,
    fullName?: string,
    phone?: string
  ) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, fullName, phone }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.message || "Registration failed");
    if (data?.session?.access_token && data?.user) {
      localStorage.setItem(STORAGE_KEYS.token, data.session.access_token);
      setAuthUser(data.user);
    }
    return { requiresEmailConfirmation: Boolean(data?.requiresEmailConfirmation) };
  };

  const updateCustomerPhone = async (phone: string) => {
    if (!authUser?.id) throw new Error("Not authenticated");
    const res = await fetch(`${API_URL}/customers/${authUser.id}/phone`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.message || "Failed to save phone number");
    }
    setAuthUser((prev) => (prev ? { ...prev, phone: data.phone } : prev));
  };

  const loginWithOAuth = async (provider: "google" = "google") => {
    const redirectTo = `${window.location.origin}/account`;
    const res = await fetch(
      `${API_URL}/auth/oauth/${provider}?redirectTo=${encodeURIComponent(redirectTo)}`
    );
    const data = await res.json();
    if (!res.ok || !data?.url) {
      throw new Error(data?.message || `Failed to start ${provider} login`);
    }
    window.location.href = data.url;
  };

  const submitForgotPassword = async (payload: {
    email: string;
    fullName?: string;
    phone?: string;
    note?: string;
  }) => {
    const res = await fetch(`${API_URL}/password-resets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to submit reset request");
  };

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const refreshWishlist = async () => {
    const token = localStorage.getItem(STORAGE_KEYS.token);
    if (!token) {
      setWishlist([]);
      setWishlistProducts([]);
      return;
    }
    setWishlistLoading(true);
    try {
      const res = await fetch(`${API_URL}/favorites`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setWishlist(Array.isArray(data?.productIds) ? data.productIds : []);
        setWishlistProducts(
          Array.isArray(data?.products) ? data.products.map(mapApiProduct) : []
        );
      }
    } catch {
      // ignore network errors
    } finally {
      setWishlistLoading(false);
    }
  };

  useEffect(() => {
    const userId = authUser?.id;
    if (!userId) return;
    const token = localStorage.getItem(STORAGE_KEYS.token);
    if (!token) return;
    let active = true;
    fetch(`${API_URL}/favorites`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setWishlist(Array.isArray(data.productIds) ? data.productIds : []);
        setWishlistProducts(
          Array.isArray(data.products) ? data.products.map(mapApiProduct) : []
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [authUser?.id]);

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.token);
    setAuthUser(null);
    setWishlist([]);
    setWishlistProducts([]);
  };

  const dir: "ltr" | "rtl" = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEYS.locale, locale);
      document.cookie = `lf_locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {}
  }, [locale, dir, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareList.slice(0, 2)));
    } catch {}
  }, [compareList, hydrated]);

  const setLocale = (loc: Locale) => setLocaleState(loc);
  const toggleLocale = () => setLocaleState((prev) => (prev === "en" ? "ar" : "en"));

  const addToCart = (incoming: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === incoming.productId && item.variantId === incoming.variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + incoming.quantity,
        };
        return next;
      }
      return [...prev, incoming];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (productId: string, variantId: string | undefined, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = async (productId: string) => {
    if (!authUser) {
      showToast(
        locale === "ar"
          ? "يرجى تسجيل الدخول أولاً لإضافة المنتجات إلى المفضلة"
          : "Please sign in first to add items to your favorites"
      );
      setAccountDrawerOpen(true);
      return;
    }

    const token = localStorage.getItem(STORAGE_KEYS.token);
    if (!token) {
      setAccountDrawerOpen(true);
      return;
    }

    const wasWishlisted = wishlist.includes(productId);
    setWishlist((prev) =>
      wasWishlisted ? prev.filter((id) => id !== productId) : [...prev, productId]
    );

    try {
      const res = await fetch(`${API_URL}/favorites/toggle`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      if (!res.ok) throw new Error("Failed to update favorites");
      const data = await res.json();
      if (Array.isArray(data?.productIds)) {
        setWishlist(data.productIds);
      }
      if (Array.isArray(data?.products)) {
        setWishlistProducts(data.products.map(mapApiProduct));
      }
    } catch {
      setWishlist((prev) =>
        wasWishlisted
          ? prev.includes(productId)
            ? prev
            : [...prev, productId]
          : prev.filter((id) => id !== productId)
      );
      showToast(
        locale === "ar"
          ? "تعذر تحديث المفضلة، حاول مرة أخرى"
          : "Could not update favorites, please try again"
      );
    }
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const toggleCompare = (productId: string) => {
    if (compareList.includes(productId)) {
      setCompareList((prev) => prev.filter((id) => id !== productId));
      return;
    }
    if (compareList.length >= 2) {
      showToast(
        locale === "ar"
          ? "يمكنك مقارنة منتجين كحد أقصى"
          : "You can compare up to 2 products maximum"
      );
      return;
    }
    setCompareList((prev) => [...prev, productId]);
  };

  const isCompared = (productId: string) => compareList.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    locale,
    dir,
    t: DICTIONARY[locale],
    toggleLocale,
    setLocale,
    products,
    categories,
    brands,
    branches,
    heroSlides,
    sliders,
    siteSettings,
    catalogReady,
    authUser,
    authLoading,
    loginWithEmail,
    registerWithEmail,
    updateCustomerPhone,
    loginWithOAuth,
    submitForgotPassword,
    logout,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    wishlist,
    wishlistProducts,
    wishlistLoading,
    toggleWishlist,
    isWishlisted,
    refreshWishlist,
    compareList,
    toggleCompare,
    isCompared,
    isCategoryDrawerOpen,
    setCategoryDrawerOpen,
    isAccountDrawerOpen,
    setAccountDrawerOpen,
    isMobileMenuOpen,
    setMobileMenuOpen,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[9999] -translate-x-1/2 rounded-full border border-[#D9FF00]/50 bg-[#0B100B]/95 px-5 py-2.5 text-xs font-extrabold text-[#D9FF00] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
