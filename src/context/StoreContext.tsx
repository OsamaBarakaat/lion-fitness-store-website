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
import { STORE_BRANCHES, STORE_INFO } from "@/data/stores";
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
  // Auth (Email + Google + Facebook via Supabase)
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
  loginWithOAuth: (provider: "google" | "facebook") => Promise<void>;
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
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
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
  const [compareList, setCompareList] = useState<string[]>([]);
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
      const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      const savedCompare = localStorage.getItem(STORAGE_KEYS.compare);
      if (savedCompare) setCompareList(JSON.parse(savedCompare));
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
          setSiteSettings((prev) => ({ ...prev, ...data.settings }));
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

  const loginWithOAuth = async (provider: "google" | "facebook") => {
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

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.token);
    setAuthUser(null);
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
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareList));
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

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const toggleCompare = (productId: string) => {
    setCompareList((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev.slice(-3), productId]
    );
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
    toggleWishlist,
    isWishlisted,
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

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
