import { Locale } from "@/types/store";

export const DICTIONARY: Record<
  Locale,
  {
    brandName: string;
    brandTagline: string;
    supportLabel: string;
    supportPhone: string;
    shippingLabel: string;
    shippingValue: string;
    allCategories: string;
    navShop: string;
    navStores: string;
    navContacts: string;
    navDelivery: string;
    navMeals: string;
    navEquipment: string;
    searchPrefix: string;
    searchTerms: string[];
    searchPlaceholders: string[];
    viewAllResults: string;
    noSearchResults: string;
    myAccount: string;
    wishlist: string;
    compare: string;
    cart: string;
    egp: string;
    topOffers: string;
    shopAllDeals: string;
    newArrivals: string;
    allProducts: string;
    shopByBrand: string;
    nearestBranchTitle: string;
    nearestBranchSubtitle: string;
    directions: string;
    addToCart: string;
    selectOptions: string;
    outOfStock: string;
    inStock: string;
    buyNow: string;
    checkStoreAvailability: string;
    addToWishlist: string;
    removeFromWishlist: string;
    addToCompare: string;
    share: string;
    sku: string;
    clearSelection: string;
    chooseVariantForNutrition: string;
    nutritionFactsTitle: string;
    macrosTitle: string;
    equipmentSpecsTitle: string;
    servingSize: string;
    servingsPerContainer: string;
    per100g: string;
    perServing: string;
    ingredients: string;
    calories: string;
    protein: string;
    carbs: string;
    fats: string;
    fiber: string;
    allergens: string;
    heatingInstructions: string;
    material: string;
    dimensions: string;
    weightCapacity: string;
    warranty: string;
    includedAccessories: string;
    description: string;
    deliveryShippingRates: string;
    freeShippingNote: string;
    freeReturnsNote: string;
    specifications: string;
    customerReviews: string;
    onlyWithImages: string;
    writeReview: string;
    filterByPrice: string;
    filterButton: string;
    productVertical: string;
    brands: string;
    origin: string;
    showCount: string;
    sortBy: string;
    sortPopularity: string;
    sortRating: string;
    sortLatest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    shoppingCart: string;
    checkout: string;
    orderComplete: string;
    subtotal: string;
    viewCart: string;
    emptyCart: string;
    continueShopping: string;
    applyCoupon: string;
    couponPlaceholder: string;
    youMayBeInterested: string;
    trustFastShipping: string;
    trustFastShippingSub: string;
    trustOnlinePayment: string;
    trustOnlinePaymentSub: string;
    trustSupport: string;
    trustSupportSub: string;
    trustReturns: string;
    trustReturnsSub: string;
    importantCategories: string;
    usefulLinks: string;
    contactUs: string;
    reply247: string;
    rightsReserved: string;
    menu: string;
    shop: string;
    whatsapp: string;
    aboutUs: string;
    faqs: string;
    privacyPolicy: string;
    termsConditions: string;
  }
> = {
  en: {
    brandName: "LION FITNESS",
    brandTagline:
      "Your premier destination in Egypt for certified sports supplements, fresh high-protein healthy meals, and pro-grade fitness equipment.",
    supportLabel: "Fast Delivery",
    supportPhone: "010 80 535726",
    shippingLabel: "Shipping",
    shippingValue: "All Over Egypt",
    allCategories: "All Categories",
    navShop: "Shop",
    navStores: "Branch",
    navContacts: "Contacts",
    navDelivery: "Delivery & Return",
    navMeals: "Healthy Meals",
    navEquipment: "Equipment",
    searchPrefix: "Search for",
    searchTerms: [
      "Creatine...",
      "Whey Protein...",
      "Healthy Meals...",
      "Adjustable Dumbbells...",
      "Pre-Workout...",
    ],
    searchPlaceholders: [
      "Search for Creatine...",
      "Search for Whey Protein...",
      "Search for Healthy Meals...",
      "Search for Adjustable Dumbbells...",
      "Search for Pre-Workout...",
    ],
    viewAllResults: "View all results",
    noSearchResults: "No matching products found.",
    myAccount: "My Account",
    wishlist: "Wishlist",
    compare: "Compare",
    cart: "Cart",
    egp: "EGP",
    topOffers: "Top Offers",
    shopAllDeals: "Shop all deals",
    newArrivals: "New Arrivals & Bundles",
    allProducts: "All Products",
    shopByBrand: "Shop by Brand",
    nearestBranchTitle: "Know Your Nearest Branch",
    nearestBranchSubtitle: "Visit any of our 8 branches across Egypt for expert consultation and instant pickup.",
    directions: "Directions",
    addToCart: "Add to cart",
    selectOptions: "Select options",
    outOfStock: "Sold out",
    inStock: "In stock",
    buyNow: "Buy Now",
    checkStoreAvailability: "Check Availability In Stores",
    addToWishlist: "Add to wishlist",
    removeFromWishlist: "In wishlist",
    addToCompare: "Add to compare",
    share: "Share",
    sku: "SKU",
    clearSelection: "Clear",
    chooseVariantForNutrition:
      "Choose the right variation (flavor) to see the full nutritional facts",
    nutritionFactsTitle: "Nutrition Facts",
    macrosTitle: "Meal Macros & Info",
    equipmentSpecsTitle: "Technical Specifications",
    servingSize: "Serving Size",
    servingsPerContainer: "Servings Per Container",
    per100g: "Per 100g",
    perServing: "Per Serving",
    ingredients: "Ingredients",
    calories: "Calories",
    protein: "Protein",
    carbs: "Carbs",
    fats: "Fats",
    fiber: "Fiber",
    allergens: "Allergens",
    heatingInstructions: "Heating Instructions",
    material: "Material",
    dimensions: "Dimensions",
    weightCapacity: "Weight / Capacity",
    warranty: "Warranty",
    includedAccessories: "Included Accessories",
    description: "Description",
    deliveryShippingRates: "Delivery & Shipping Rates",
    freeShippingNote: "Free shipping on orders over 4,000 EGP",
    freeReturnsNote: "Free 14-Day returns on eligible items",
    specifications: "Specifications",
    customerReviews: "Customer Reviews",
    onlyWithImages: "Only with images",
    writeReview: "Write a Review",
    filterByPrice: "Filter by price",
    filterButton: "Filter",
    productVertical: "Department",
    brands: "Brands",
    origin: "Origin",
    showCount: "Show",
    sortBy: "Sort by",
    sortPopularity: "Popularity",
    sortRating: "Average rating",
    sortLatest: "Latest",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    shoppingCart: "Shopping Cart",
    checkout: "Checkout",
    orderComplete: "Order Complete",
    subtotal: "Subtotal",
    viewCart: "View Cart",
    emptyCart: "Your shopping cart is currently empty.",
    continueShopping: "Return to Shop",
    applyCoupon: "Apply coupon",
    couponPlaceholder: "Coupon code (try LION10)",
    youMayBeInterested: "You May Be Interested In…",
    trustFastShipping: "Fast shipping",
    trustFastShippingSub: "within 48 hours",
    trustOnlinePayment: "100% Authentic",
    trustOnlinePaymentSub: "Factory-sealed & verified",
    trustSupport: "24/7 support",
    trustSupportSub: "Unlimited help desk",
    trustReturns: "14-day returns",
    trustReturnsSub: "On eligible items",
    importantCategories: "Important Categories",
    usefulLinks: "Useful Links",
    contactUs: "Contact us",
    reply247: "We reply 24/7",
    rightsReserved: "© 2026 Lion Fitness Store. All rights reserved.",
    menu: "Menu",
    shop: "Shop",
    whatsapp: "WhatsApp",
    aboutUs: "About Us",
    faqs: "FAQs",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms & Conditions",
  },
  ar: {
    brandName: "لايون فيتنس",
    brandTagline:
      "وجهتك الأولى في مصر للمكملات الغذائية الأصلية، الوجبات الصحية عالية البروتين، والمعدات الرياضية الاحترافية.",
    supportLabel: "توصيل سريع",
    supportPhone: "010 80 535726",
    shippingLabel: "الشحن",
    shippingValue: "لجميع أنحاء مصر",
    allCategories: "جميع الأقسام",
    navShop: "المتجر",
    navStores: "الفرع",
    navContacts: "تواصل معنا",
    navDelivery: "الشحن والاسترجاع",
    navMeals: "الوجبات الصحية",
    navEquipment: "المعدات الرياضية",
    searchPrefix: "ابحث عن",
    searchTerms: [
      "كرياتين...",
      "واي بروتين...",
      "وجبات صحية...",
      "دمبل قابل للتعديل...",
      "بري ورك أوت...",
    ],
    searchPlaceholders: [
      "ابحث عن كرياتين...",
      "ابحث عن واي بروتين...",
      "ابحث عن وجبات صحية عالية البروتين...",
      "ابحث عن دمبل قابل للتعديل...",
      "ابحث عن بري ورك أوت...",
    ],
    viewAllResults: "عرض كل النتائج",
    noSearchResults: "لا توجد منتجات مطابقة لبحثك.",
    myAccount: "حسابي",
    wishlist: "المفضلة",
    compare: "المقارنة",
    cart: "السلة",
    egp: "ج.م",
    topOffers: "أقوى العروض",
    shopAllDeals: "تسوق كل العروض",
    newArrivals: "وصل حديثاً والباقات",
    allProducts: "كل المنتجات",
    shopByBrand: "تسوق حسب البراند",
    nearestBranchTitle: "اعرف أقرب فرع ليك",
    nearestBranchSubtitle:
      "زُر أي فرع من فروعنا الثمانية في مصر للاستشارة المجانية والاستلام الفوري.",
    directions: "الاتجاهات",
    addToCart: "أضف إلى السلة",
    selectOptions: "اختر الخيارات",
    outOfStock: "نفدت الكمية",
    inStock: "متوفر في المخزون",
    buyNow: "اشتري الآن",
    checkStoreAvailability: "تحقق من التوفر في الفروع",
    addToWishlist: "أضف للمفضلة",
    removeFromWishlist: "في المفضلة",
    addToCompare: "أضف للمقارنة",
    share: "مشاركة",
    sku: "كود المنتج",
    clearSelection: "مسح الاختيار",
    chooseVariantForNutrition:
      "اختر النكهة المطلوبة لعرض الحقائق الغذائية كاملة",
    nutritionFactsTitle: "الحقائق الغذائية",
    macrosTitle: "السعرات والماكروز للوجبة",
    equipmentSpecsTitle: "المواصفات الفنية للمعدة",
    servingSize: "حجم الحصة",
    servingsPerContainer: "عدد الحصص بالعبوة",
    per100g: "لكل 100 جم",
    perServing: "لكل حصة",
    ingredients: "المكونات",
    calories: "السعرات",
    protein: "البروتين",
    carbs: "الكربوهيدرات",
    fats: "الدهون",
    fiber: "الألياف",
    allergens: "مسببات الحساسية",
    heatingInstructions: "تعليمات التسخين",
    material: "الخامة",
    dimensions: "الأبعاد",
    weightCapacity: "الوزن / السعة",
    warranty: "الضمان",
    includedAccessories: "الملحقات المرفقة",
    description: "الوصف التفصيلي",
    deliveryShippingRates: "مواعيد وأسعار الشحن",
    freeShippingNote: "شحن مجاني للطلبات فوق 4,000 ج.م",
    freeReturnsNote: "استرجاع مجاني خلال 14 يوماً للمنتجات المؤهلة",
    specifications: "المواصفات",
    customerReviews: "تقييمات العملاء",
    onlyWithImages: "التقييمات بالصور فقط",
    writeReview: "أضف تقييمك",
    filterByPrice: "تصفية حسب السعر",
    filterButton: "تصفية",
    productVertical: "القسم الرئيسي",
    brands: "العلامات التجارية",
    origin: "بلد المنشأ",
    showCount: "عرض",
    sortBy: "ترتيب حسب",
    sortPopularity: "الأكثر مبيعاً",
    sortRating: "الأعلى تقييماً",
    sortLatest: "الأحدث",
    sortPriceAsc: "السعر: من الأقل للأعلى",
    sortPriceDesc: "السعر: من الأعلى للأقل",
    shoppingCart: "سلة التسوق",
    checkout: "إتمام الطلب",
    orderComplete: "تأكيد الطلب",
    subtotal: "الإجمالي الفرعي",
    viewCart: "عرض السلة",
    emptyCart: "سلة التسوق فارغة حالياً.",
    continueShopping: "العودة للمتجر",
    applyCoupon: "تطبيق الكوبون",
    couponPlaceholder: "كود الخصم (جرب LION10)",
    youMayBeInterested: "قد يهمك أيضاً…",
    trustFastShipping: "شحن سريع",
    trustFastShippingSub: "خلال 48 ساعة",
    trustOnlinePayment: "أصلي ومضمون 100%",
    trustOnlinePaymentSub: "مكملات مختومة ومعتمدة",
    trustSupport: "دعم فني 24/7",
    trustSupportSub: "مساعدة متواصلة",
    trustReturns: "استرجاع 14 يوم",
    trustReturnsSub: "على المنتجات المؤهلة",
    importantCategories: "أهم الأقسام",
    usefulLinks: "روابط مهمة",
    contactUs: "تواصل معنا",
    reply247: "نرد على مدار 24/7",
    rightsReserved: "© 2026 متجر لايون فيتنس. جميع الحقوق محفوظة.",
    menu: "القائمة",
    shop: "المتجر",
    whatsapp: "واتساب",
    aboutUs: "من نحن",
    faqs: "الأسئلة الشائعة",
    privacyPolicy: "سياسة الخصوصية",
    termsConditions: "الشروط والأحكام",
  },
};
