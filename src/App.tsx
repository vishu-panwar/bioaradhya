import { FormEvent, ReactNode, useEffect, useMemo, useState, memo, useCallback } from "react";
import emailjs from '@emailjs/browser';

// Images from public folder - these paths work in both dev and production
const heroMascot = '/cheerful-leafy-medicine-bottle-mascot.png';
const contactTeam = '/leafy-care-team-online.png';
const faqMascot = '/cheerful-herbal-health-mascot.png';
const aboutHeroMascot = '/Cheerful Medicine Bottle and Heart Mascots.png';
const purposeImage1 = '/image 1.png';
const purposeImage2 = '/image 2.png';
const purposeImage3 = '/image 3.png';
const purposeImage4 = '/image 4.png';
const immunityImg = '/immunity.png';
const womensHealthImg = '/womens-health.png';
const skinHairImg = '/skin-and-hair.png';
const digestionImg = '/digestion.png';
const stressSleepImg = '/stress-and-sleep.png';
const childrensCareImg = '/childrens-care.png';
const asthamaxImg = '/asthamax-drops.png';
const asthamaxMascotImg = '/asthamax-mascot.png';
const immunityDropsImg = '/Infection Drops Homeopathic Product Mockup.png';


type IconName =
  | "search"
  | "bag"
  | "user"
  | "heart"
  | "arrow"
  | "star"
  | "leaf"
  | "shield"
  | "truck"
  | "phone"
  | "check"
  | "instagram"
  | "menu"
  | "close";

const Icon = memo(function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = useMemo(() => ({
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bag: <><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    star: <path d="m12 2.8 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.8Z" />,
    leaf: <><path d="M20 4C11 4 5 9 5 16c0 2 1 4 3 4 7 0 12-7 12-16Z" /><path d="M4 21c3-6 7-9 12-12" /></>,
    shield: <><path d="M12 3 4.5 6v5.5c0 4.7 3.1 7.8 7.5 9.5 4.4-1.7 7.5-4.8 7.5-9.5V6L12 3Z" /><path d="m9 12 2 2 4-4" /></>,
    truck: <><path d="M3 6h11v10H3Z" /><path d="M14 10h4l3 3v3h-7Z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 18h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }), []);
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
});

const photos = {
  doctor: "https://images.unsplash.com/photo-1623854767648-e7bb8009f0db?auto=format&fit=crop&w=1100&q=90",
  doctorTwo: "https://images.unsplash.com/photo-1659353888906-adb3e0041693?auto=format&fit=crop&w=900&q=85",
  pharmacy: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=1000&q=85",
  consult: "https://images.unsplash.com/photo-1576091358783-a212ec293ff3?auto=format&fit=crop&w=1000&q=85",
  bottles: [
    "https://images.unsplash.com/photo-1671493234071-93f7b9a1f937?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1611072965169-e1534f6f300c?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1596086016949-e51ca674912e?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1671492241117-116140bdc1dd?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1550159793-baf23ed9b337?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1560521166-99f8bed834f5?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1550159793-14403c6e5d35?auto=format&fit=crop&w=600&q=85",
    "https://images.unsplash.com/photo-1781595452212-a1db01b664ce?auto=format&fit=crop&w=600&q=85",
  ],
};

// ============================================================
// PRODUCT CATALOG � Add or edit products here
// ============================================================
// To add a new product:
//   1. Copy one of the objects below
//   2. Paste it at the end of the PRODUCT_CATALOG array (before the closing ])
//   3. Fill in all fields � required fields are marked [REQUIRED]
//   4. Add the product image to the /public folder and reference it as '/your-image.png'
//   5. Save � the product will appear on the Home, Shop, and detail pages automatically
// ============================================================

interface ProductData {
  // [REQUIRED] Shown on cards and detail pages
  name: string;
  use: string;           // Short tagline, e.g. "For respiratory problems"
  price: string;         // e.g. "?165"
  oldPrice: string;      // Original price shown with strikethrough
  category: string;      // Must match one of the shopCategories for filtering to work
  tag: string;           // Badge on card, e.g. "Bestseller", "Save 15%"

  // [REQUIRED] Images
  image: string;         // Main product image path from /public, e.g. '/my-product.png'
  gallery: string[];     // Array of gallery image paths. First entry should be the main image.

  // [REQUIRED] Detail page content
  composition: string[];  // List of ingredients
  presentation: string;   // Pack size, e.g. "30ML pack"
  dosage: string;         // Dosage instructions
  overview: string;       // 2-3 sentence paragraph about the product
  benefits: string[];     // List of 4-6 benefit bullet points
  howToUse?: string;      // Detailed usage instructions (optional, defaults to dosage)
  ingredientsSafety?: string; // Ingredients and safety information (optional)
  goodToKnow?: string[];  // Extra tips and information (optional)
}

const PRODUCT_CATALOG: ProductData[] = [
  // --- PRODUCT 1 -------------------------------------------
  {
    name: "Thyrodx",
    use: "Thyroid health support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Women's Health",
    tag: "Bestseller",
    image: "/new images/Product 1 Thyrodx.png",
    gallery: ["/new images/Product 1 Thyrodx.png"],
    composition: [
      "Phytolacca Q",
      "Fucus Ves Q",
      "Thyroidinum 3x",
    ],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview:
      "Thyrodx supports healthy thyroid function and metabolism naturally. Formulated with traditional homeopathic ingredients, it helps maintain hormonal balance and overall wellness.",
    benefits: [
      "Supports thyroid health",
      "Regulates metabolism",
      "Improves energy levels",
      "Safe for long-term use",
    ],
  },

  // --- PRODUCT 2 -------------------------------------------
  {
    name: "Mensofit Tonic",
    use: "Women's wellness support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Women's Health",
    tag: "Popular",
    image: "/new images/Product 2 Mensofit Tonic.png",
    gallery: ["/new images/Product 2 Mensofit Tonic.png"],
    composition: [
      "Pulsatilla 30C",
      "Sepia 30C",
      "Caulophyllum 30C",
    ],
    presentation: "100ML tonic",
    dosage: "1 teaspoon twice daily or as directed by the physician",
    overview:
      "Mensofit Tonic supports women's hormonal balance and reproductive health naturally. It addresses menstrual concerns and promotes overall wellness with a gentle, holistic approach.",
    benefits: [
      "Supports hormonal balance",
      "Eases menstrual discomfort",
      "Reduces PMS symptoms",
      "Safe for long-term use",
    ],
  },

  // --- PRODUCT 3 -------------------------------------------
  {
    name: "Cholesto Tonic",
    use: "Cholesterol management",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Save 16%",
    image: "/new images/Product 3 Cholesto Tonic.png",
    gallery: ["/new images/Product 3 Cholesto Tonic.png"],
    composition: [
      "Allium Sativum Q",
      "Crataegus Q",
      "Arjuna Q",
    ],
    presentation: "100ML tonic",
    dosage: "1 teaspoon twice daily or as directed by the physician",
    overview:
      "Cholesto Tonic helps manage cholesterol levels naturally. This formulation supports cardiovascular health and promotes overall heart wellness with gentle, effective ingredients.",
    benefits: [
      "Supports healthy cholesterol levels",
      "Promotes heart health",
      "Improves circulation",
      "Safe supportive therapy",
    ],
  },

  // --- PRODUCT 4 -------------------------------------------
  {
    name: "UTI",
    use: "Urinary tract health",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Popular",
    image: "/new images/Product 4 UTI.png",
    gallery: ["/new images/Product 4 UTI.png"],
    composition: [
      "Cantharis 30C",
      "Berberis Vul Q",
      "Equisetum Q",
    ],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily in water or as directed by the physician",
    overview:
      "UTI provides natural support for urinary tract health. This formulation addresses urinary discomfort and promotes healthy urinary function with gentle, effective homeopathic ingredients.",
    benefits: [
      "Supports urinary tract wellness",
      "Eases discomfort",
      "Reduces inflammation",
      "Safe for regular use under guidance",
    ],
  },

  // --- PRODUCT 5 -------------------------------------------
  {
    name: "Cholesterol",
    use: "Lipid profile management",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Save 15%",
    image: "/new images/Product 5 Cholesterol.png",
    gallery: ["/new images/Product 5 Cholesterol.png"],
    composition: [
      "Allium Sativum Q",
      "Crataegus Q",
      "Arjuna Q",
    ],
    presentation: "30ML drops",
    dosage: "15 drops twice daily in water or as directed by the physician",
    overview:
      "Cholesterol supports healthy lipid profiles and cardiovascular wellness. This natural formulation helps manage cholesterol levels while promoting overall heart health with gentle, effective ingredients.",
    benefits: [
      "Supports healthy cholesterol levels",
      "Promotes cardiovascular health",
      "Improves lipid metabolism",
      "Safe for long-term supportive use",
    ],
  },

  // --- PRODUCT 6 -------------------------------------------
  {
    name: "Ashamax",
    use: "Respiratory wellness",
    price: "₹189",
    oldPrice: "₹189",
    category: "Respiratory Care",
    tag: "Top rated",
    image: "/new images/Product 6 Ashamax.png",
    gallery: ["/new images/Product 6 Ashamax.png"],
    composition: [
      "Blatta Orientalis Q",
      "Aspidosperma Q",
      "Lobelia Inflata Q",
      "Justicia Adhatoda Q",
      "Ipecacuanha 3x",
    ],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview:
      "Ashamax is a comprehensive homeopathic respiratory formula combining traditional botanicals to support breathing comfort. It addresses respiratory discomfort with a gentle, holistic approach.",
    benefits: [
      "Supports ease of breathing",
      "Helps with respiratory discomfort",
      "Combines herbal extracts",
      "Gentle non-habit-forming formula",
    ],
  },

  // --- PRODUCT 7 -------------------------------------------
  {
    name: "Allerx",
    use: "Natural allergy relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Immunity",
    tag: "Popular",
    image: "/new images/Product 7 Allerx.png",
    gallery: ["/new images/Product 7 Allerx.png"],
    composition: [
      "Allium Cepa 30C",
      "Euphrasia Q",
      "Sabadilla 30C",
    ],
    presentation: "30ML drops",
    dosage: "15 drops 3-4 times daily or as directed by the physician",
    overview:
      "Allerx provides effective relief from seasonal allergies naturally. This formulation addresses common allergy symptoms with gentle, non-drowsy ingredients suitable for all ages.",
    benefits: [
      "Relieves sneezing and watery eyes",
      "Reduces allergic reactions",
      "Non-drowsy formula",
      "Safe for all ages",
    ],
  },

  // --- PRODUCT 8 -------------------------------------------
  {
    name: "Infection",
    use: "Immune defense support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Immunity",
    tag: "Bestseller",
    image: "/new images/Product 8 Infection.png",
    gallery: ["/new images/Product 8 Infection.png"],
    composition: [
      "Echinacea Q",
      "Baptisia Q",
      "Thuja Occidentalis 30",
    ],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview:
      "Infection provides natural support for the body's immune defenses. This formulation helps protect against infections and supports recovery with gentle, effective homeopathic ingredients.",
    benefits: [
      "Strengthens immune defenses",
      "Supports recovery",
      "Reduces susceptibility to infections",
      "Safe for regular use",
    ],
  },

  // --- PRODUCT 9 -------------------------------------------
  {
    name: "Hair Care",
    use: "Nourishment and growth",
    price: "₹189",
    oldPrice: "₹189",
    category: "Skin & Hair",
    tag: "Top Rated",
    image: "/new images/Product 9 Hair Care.png",
    gallery: ["/new images/Product 9 Hair Care.png"],
    composition: ["Arnica Q", "Jaborandi Q", "Lycopodium 3x"],
    presentation: "100ML tonic",
    dosage: "1 teaspoon twice daily or as directed by the physician",
    overview: "Hair Care nourishes follicles and promotes healthy hair growth naturally.",
    benefits: ["Reduces hair fall", "Stimulates growth", "Strengthens roots", "Improves texture"],
  },

  // --- PRODUCT 10 -------------------------------------------
  {
    name: "UT Fibro",
    use: "Urinary tract wellness",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Save 16%",
    image: "/new images/Product 10 UT Fibro.png",
    gallery: ["/new images/Product 10 UT Fibro.png"],
    composition: ["Berberis Vul Q", "Lycopodium 30C", "Cantharis 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "UT Fibro supports urinary tract health and helps manage discomfort naturally.",
    benefits: ["Eases urinary discomfort", "Supports tract wellness", "Reduces inflammation", "Safe supportive care"],
  },

  // --- PRODUCT 11 -------------------------------------------
  {
    name: "Jointos",
    use: "Joint health and mobility",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Popular",
    image: "/new images/Product 11 Jointos.png",
    gallery: ["/new images/Product 11 Jointos.png"],
    composition: ["Rhus Tox 30C", "Bryonia 30C", "Ruta 30C"],
    presentation: "30ML drops",
    dosage: "15-20 drops 3 times daily or as directed by the physician",
    overview: "Jointos manages joint pain, stiffness, and inflammation naturally for better mobility.",
    benefits: ["Relieves joint pain", "Reduces inflammation", "Improves mobility", "Safe long-term use"],
  },

  // --- PRODUCT 12 -------------------------------------------
  {
    name: "Immunity",
    use: "Natural defense booster",
    price: "₹189",
    oldPrice: "₹189",
    category: "Immunity",
    tag: "Bestseller",
    image: "/new images/Product 12 Immunity.png",
    gallery: ["/new images/Product 12 Immunity.png"],
    composition: ["Echinacea Angustifolia Q", "Baptisia Tinctoria Q", "Thuja Occidentalis 30C"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Immunity strengthens your body's natural defense mechanisms against infections.",
    benefits: ["Strengthens immunity", "Protects against infections", "Safe for long-term use", "Suitable for all ages"],
  },

  // --- PRODUCT 13 -------------------------------------------
  {
    name: "WartX",
    use: "Wart removal support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Skin & Hair",
    tag: "Save 17%",
    image: "/new images/Product 13 WartX.png",
    gallery: ["/new images/Product 13 WartX.png"],
    composition: ["Thuja Q", "Antimonium Crud 30C", "Causticum 30C"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "WartX helps remove warts and skin growths naturally and safely.",
    benefits: ["Removes warts", "Safe application", "Prevents recurrence", "Gentle formula"],
  },

  // --- PRODUCT 14 -------------------------------------------
  {
    name: "Sciatica",
    use: "Nerve pain relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Popular",
    image: "/new images/Product 14 Sciatica.png",
    gallery: ["/new images/Product 14 Sciatica.png"],
    composition: ["Colocynth 30C", "Hypericum 30C", "Mag Phos 6x"],
    presentation: "30ML drops",
    dosage: "15-20 drops 3 times daily or as directed by the physician",
    overview: "Sciatica provides relief from sciatic nerve pain and leg discomfort naturally.",
    benefits: ["Relieves nerve pain", "Reduces radiating pain", "Improves mobility", "Safe long-term use"],
  },

  // --- PRODUCT 15 -------------------------------------------
  {
    name: "Glow More",
    use: "Radiant healthy skin",
    price: "₹189",
    oldPrice: "₹189",
    category: "Skin & Hair",
    tag: "Top Rated",
    image: "/new images/Product 15 Glow More.png",
    gallery: ["/new images/Product 15 Glow More.png"],
    composition: ["Berberis Aqui Q", "Sulphur 30C", "Sarsaparilla Q"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Glow More promotes clear, healthy, and radiant skin from within naturally.",
    benefits: ["Promotes clear skin", "Reduces acne", "Purifies blood", "Improves texture"],
  },

  // --- PRODUCT 16 -------------------------------------------
  {
    name: "Stone R",
    use: "Kidney stone care",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Save 16%",
    image: "/new images/Product 16 Stone R.png",
    gallery: ["/new images/Product 16 Stone R.png"],
    composition: ["Berberis Vul Q", "Lycopodium 30C", "Hydrangea Q"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Stone R helps dissolve kidney stones and prevents formation naturally.",
    benefits: ["Dissolves stones", "Prevents formation", "Eases urinary pain", "Supports kidney health"],
  },

  // --- PRODUCT 17 -------------------------------------------
  {
    name: "Liver Fit",
    use: "Liver health support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Digestive Care",
    tag: "Popular",
    image: "/new images/Product 17 Liver Fit.png",
    gallery: ["/new images/Product 17 Liver Fit.png"],
    composition: ["Chelidonium Q", "Carduus Q", "Taraxacum Q"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Liver Fit supports liver cleansing and improves digestion naturally.",
    benefits: ["Supports detoxification", "Improves digestion", "Reduces congestion", "Safe regular use"],
  },

  // --- PRODUCT 18 -------------------------------------------
  {
    name: "Sineox",
    use: "Sinus congestion relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Respiratory Care",
    tag: "Save 17%",
    image: "/new images/Product 18 Sineox.png",
    gallery: ["/new images/Product 18 Sineox.png"],
    composition: ["Kali Bich 30C", "Hydrastis Q", "Pulsatilla 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 4 times daily or as directed by the physician",
    overview: "Sineox clears blocked sinuses and reduces inflammation naturally.",
    benefits: ["Clears congestion", "Reduces sinus pain", "Addresses chronic sinusitis", "Safe seasonal use"],
  },

  // --- PRODUCT 19 -------------------------------------------
  {
    name: "Ovary Cyst",
    use: "Ovarian health support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Women's Health",
    tag: "Popular",
    image: "/new images/Product 19 Ovary Cyst.png",
    gallery: ["/new images/Product 19 Ovary Cyst.png"],
    composition: ["Apis Mel 30C", "Lachesis 30C", "Thuja 30C"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Ovary Cyst provides natural support for ovarian health and cyst management.",
    benefits: ["Supports ovarian health", "Reduces discomfort", "Natural management", "Safe supportive care"],
  },

  // --- PRODUCT 20 -------------------------------------------
  {
    name: "Skin Care",
    use: "Healthy radiant skin",
    price: "₹189",
    oldPrice: "₹189",
    category: "Skin & Hair",
    tag: "Bestseller",
    image: "/new images/Product 20 Skin Care.png",
    gallery: ["/new images/Product 20 Skin Care.png"],
    composition: ["Berberis Aqui Q", "Sulphur 30C", "Graphites 30C"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Skin Care promotes healthy, clear, and radiant skin naturally.",
    benefits: ["Clears skin problems", "Reduces blemishes", "Improves complexion", "Safe long-term use"],
  },

  // --- PRODUCT 21 -------------------------------------------
  {
    name: "Rheumatic P",
    use: "Arthritis pain relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Top Rated",
    image: "/new images/Product 21 Rheumatic P.png",
    gallery: ["/new images/Product 21 Rheumatic P.png"],
    composition: ["Rhus Tox 30C", "Ledum 30C", "Colchicum 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Rheumatic P reduces rheumatic and arthritic pain effectively.",
    benefits: ["Reduces pain", "Improves mobility", "Eases stiffness", "Safe long-term"],
  },

  // --- PRODUCT 22 -------------------------------------------
  {
    name: "Fat Off",
    use: "Weight management support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Popular",
    image: "/new images/Product 22 Fat Off.png",
    gallery: ["/new images/Product 22 Fat Off.png"],
    composition: ["Phytolacca Q", "Fucus Ves Q", "Calcarea Carb 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Fat Off aids in healthy weight management naturally.",
    benefits: ["Supports metabolism", "Reduces cravings", "Aids weight management", "Safe therapy"],
  },

  // --- PRODUCT 23 -------------------------------------------
  {
    name: "Leucor D",
    use: "Women's wellness support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Women's Health",
    tag: "Save 16%",
    image: "/new images/Product 23 Leucor D.png",
    gallery: ["/new images/Product 23 Leucor D.png"],
    composition: ["Pulsatilla 30C", "Sepia 30C", "Calcarea Carb 30C"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Leucor D supports women's health and addresses leucorrhea naturally.",
    benefits: ["Addresses discharge", "Improves health", "Safe supportive care", "Gentle formula"],
  },

  // --- PRODUCT 24 -------------------------------------------
  {
    name: "Tumor",
    use: "Growth management support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "New Launch",
    image: "/new images/Product 24 Tumor.png",
    gallery: ["/new images/Product 24 Tumor.png"],
    composition: ["Thuja 30C", "Phytolacca 30C", "Conium 30C"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Tumor provides natural support for managing abnormal growths.",
    benefits: ["Supports natural healing", "Addresses growths", "Safe supportive therapy", "Gentle formula"],
  },

  // --- PRODUCT 25 -------------------------------------------
  {
    name: "BP Care",
    use: "Blood pressure support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Top Rated",
    image: "/new images/Product 25 BP Care.png",
    gallery: ["/new images/Product 25 BP Care.png"],
    composition: ["Rauwolfia Q", "Crataegus Q", "Baryta Mur 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "BP Care helps maintain healthy blood pressure levels naturally.",
    benefits: ["Supports BP balance", "Promotes heart health", "Reduces stress", "Safe supportive care"],
  },

  // --- PRODUCT 26 -------------------------------------------
  {
    name: "Power ON",
    use: "Energy and vitality boost",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Bestseller",
    image: "/new images/Product 26 Power ON.png",
    gallery: ["/new images/Product 26 Power ON.png"],
    composition: ["Ashwagandha Q", "Avena Sativa Q", "Ginseng Q"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Power ON boosts energy, stamina, and overall vitality naturally.",
    benefits: ["Increases energy", "Reduces fatigue", "Improves stamina", "Safe daily use"],
  },

  // --- PRODUCT 27 -------------------------------------------
  {
    name: "Leucoderma",
    use: "Skin pigmentation support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Skin & Hair",
    tag: "Popular",
    image: "/new images/Product 27 Leucoderma.png",
    gallery: ["/new images/Product 27 Leucoderma.png"],
    composition: ["Arsenic Sulph Flav 30C", "Hydrocotyle Q", "Psoralea Q"],
    presentation: "30ML drops",
    dosage: "15 drops twice daily or as directed by the physician",
    overview: "Leucoderma supports natural pigmentation and addresses vitiligo.",
    benefits: ["Supports pigmentation", "Addresses white patches", "Natural therapy", "Safe long-term use"],
  },

  // --- PRODUCT 28 -------------------------------------------
  {
    name: "Heart Care",
    use: "Cardiovascular wellness",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Top Rated",
    image: "/new images/Product 28 Heart Care.png",
    gallery: ["/new images/Product 28 Heart Care.png"],
    composition: ["Crataegus Q", "Arjuna Q", "Strophanthus Q"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Heart Care supports cardiovascular health and heart function naturally.",
    benefits: ["Supports heart health", "Improves circulation", "Reduces palpitations", "Safe supportive therapy"],
  },

  // --- PRODUCT 29 -------------------------------------------
  {
    name: "Cervo Go",
    use: "Neck and spine care",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Popular",
    image: "/new images/Product 29 Cervo Go.png",
    gallery: ["/new images/Product 29 Cervo Go.png"],
    composition: ["Rhus Tox 30C", "Hypericum 30C", "Ruta 30C"],
    presentation: "30ML drops",
    dosage: "15-20 drops 3 times daily or as directed by the physician",
    overview: "Cervo Go provides relief from cervical pain and stiffness naturally.",
    benefits: ["Relieves neck pain", "Reduces stiffness", "Improves mobility", "Safe long-term use"],
  },

  // --- PRODUCT 30 -------------------------------------------
  {
    name: "Gas Go",
    use: "Digestive comfort",
    price: "₹189",
    oldPrice: "₹189",
    category: "Digestive Care",
    tag: "Save 17%",
    image: "/new images/Product 30 Gas Go.png",
    gallery: ["/new images/Product 30 Gas Go.png"],
    composition: ["Carbo Veg 30C", "Lycopodium 30C", "China 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Gas Go relieves gas, bloating, and indigestion naturally.",
    benefits: ["Relieves gas and bloating", "Improves digestion", "Reduces discomfort", "Safe regular use"],
  },

  // --- PRODUCT 31 -------------------------------------------
  {
    name: "Migrain",
    use: "Headache relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Mind & Sleep",
    tag: "Popular",
    image: "/new images/Product 31 Migrain.png",
    gallery: ["/new images/Product 31 Migrain.png"],
    composition: ["Belladonna 30C", "Gelsemium 30C", "Spigelia 30C"],
    presentation: "30ML drops",
    dosage: "15 drops every 2 hours or as directed by the physician",
    overview: "Migrain offers effective relief from migraine and severe headaches.",
    benefits: ["Reduces migraine", "Quick relief", "Addresses nausea", "Prevents recurrence"],
  },

  // --- PRODUCT 32 -------------------------------------------
  {
    name: "Gall Bladder",
    use: "Gallbladder health support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Digestive Care",
    tag: "Save 16%",
    image: "/new images/Product 32 Gall Bladder.png",
    gallery: ["/new images/Product 32 Gall Bladder.png"],
    composition: ["Chelidonium Q", "Carduus Q", "Chionanthus Q"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Gall Bladder supports gallbladder health and addresses related discomfort.",
    benefits: ["Supports gallbladder", "Reduces discomfort", "Improves digestion", "Safe supportive care"],
  },

  // --- PRODUCT 33 -------------------------------------------
  {
    name: "Cold Care",
    use: "Cold and flu relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Respiratory Care",
    tag: "Save 17%",
    image: "/new images/Product 33 Cold Care.png",
    gallery: ["/new images/Product 33 Cold Care.png"],
    composition: ["Bryonia 30C", "Phosphorus 30C", "Rumex 3x"],
    presentation: "30ML drops",
    dosage: "15-20 drops 4 times daily or as directed by the physician",
    overview: "Cold Care provides fast relief from cough, cold, and throat irritation.",
    benefits: ["Relieves cough", "Reduces cold symptoms", "Clears congestion", "Soothes throat"],
  },

  // --- PRODUCT 34 -------------------------------------------
  {
    name: "Diabolox",
    use: "Blood sugar management",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "New Launch",
    image: "/new images/Product 34 Diabolox.png",
    gallery: ["/new images/Product 34 Diabolox.png"],
    composition: ["Syzygium Q", "Gymnema Q", "Cephalandra Q"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Diabolox aids in managing blood sugar levels naturally.",
    benefits: ["Supports blood sugar", "Reduces thirst", "Improves energy", "Safe supportive use"],
  },

  // --- PRODUCT 35 -------------------------------------------
  {
    name: "Height Up",
    use: "Growth support for children",
    price: "₹189",
    oldPrice: "₹189",
    category: "Children's Care",
    tag: "Popular",
    image: "/new images/Product 35 Height Up.png",
    gallery: ["/new images/Product 35 Height Up.png"],
    composition: ["Calcarea Phos 3x", "Calcarea Carb 30C", "Silicea 6x"],
    presentation: "25g tablet pack",
    dosage: "2 tablets 3 times daily or as directed by the physician",
    overview: "Height Up aids in healthy physical growth and development in children.",
    benefits: ["Supports growth", "Strengthens bones", "Boosts immunity", "Safe for children"],
  },

  // --- PRODUCT 36 -------------------------------------------
  {
    name: "Toxigo",
    use: "Natural detoxification",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Save 16%",
    image: "/new images/Product 36 Toxigo.png",
    gallery: ["/new images/Product 36 Toxigo.png"],
    composition: ["Nux Vomica 30C", "Berberis Q", "Taraxacum Q"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "Toxigo supports natural detoxification and cleansing of the body.",
    benefits: ["Supports detoxification", "Cleanses system", "Improves wellness", "Safe regular use"],
  },

  // --- PRODUCT 37 -------------------------------------------
  {
    name: "Backofit",
    use: "Back pain relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Everyday Wellness",
    tag: "Popular",
    image: "/new images/Product 37 Backofit.png",
    gallery: ["/new images/Product 37 Backofit.png"],
    composition: ["Rhus Tox 30C", "Hypericum 30C", "Ruta 30C"],
    presentation: "30ML drops",
    dosage: "15-20 drops 3 times daily or as directed by the physician",
    overview: "Backofit provides relief from back pain and stiffness naturally.",
    benefits: ["Relieves back pain", "Reduces stiffness", "Improves mobility", "Safe long-term use"],
  },

  // --- PRODUCT 38 -------------------------------------------
  {
    name: "Throatx",
    use: "Throat health support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Respiratory Care",
    tag: "Save 17%",
    image: "/new images/Product 38 Throatx.png",
    gallery: ["/new images/Product 38 Throatx.png"],
    composition: ["Phytolacca Q", "Merc Sol 30C", "Belladonna 30C"],
    presentation: "30ML drops",
    dosage: "15 drops 4 times daily or as directed by the physician",
    overview: "Throatx provides relief from throat pain and infections naturally.",
    benefits: ["Relieves throat pain", "Reduces infections", "Soothes irritation", "Safe regular use"],
  },

  // --- PRODUCT 39 -------------------------------------------
  {
    name: "NervoMax",
    use: "Nervous system support",
    price: "₹189",
    oldPrice: "₹189",
    category: "Mind & Sleep",
    tag: "Popular",
    image: "/new images/Product 39 NervoMax.png",
    gallery: ["/new images/Product 39 NervoMax.png"],
    composition: ["Hypericum 30C", "Mag Phos 6x", "Kali Phos 3x"],
    presentation: "30ML drops",
    dosage: "15 drops 3 times daily or as directed by the physician",
    overview: "NervoMax supports nervous system health and reduces nerve-related discomfort.",
    benefits: ["Supports nerve health", "Reduces nerve pain", "Improves function", "Safe long-term use"],
  },

  // --- PRODUCT 40 -------------------------------------------
  {
    name: "Bresto Care",
    use: "Respiratory wellness",
    price: "₹189",
    oldPrice: "₹189",
    category: "Respiratory Care",
    tag: "Top Rated",
    image: "/new images/Product 40 Bresto Care.png",
    gallery: ["/new images/Product 40 Bresto Care.png"],
    composition: ["Blatta Q", "Aspidosperma Q", "Lobelia Q"],
    presentation: "30ML drops",
    dosage: "15-20 drops 3-4 times daily or as directed by the physician",
    overview: "Bresto Care helps manage respiratory difficulties and breathing problems naturally.",
    benefits: ["Eases breathing", "Reduces respiratory issues", "Improves capacity", "Safe supportive therapy"],
  },

  // --- PRODUCT 41 -------------------------------------------
  {
    name: "Acidox",
    use: "Acidity relief",
    price: "₹189",
    oldPrice: "₹189",
    category: "Digestive Care",
    tag: "Save 16%",
    image: "/new images/Product 41 Acidox.png",
    gallery: ["/new images/Product 41 Acidox.png"],
    composition: ["Natrum Phos 3x", "Robinia 3x", "Iris Ver 3x"],
    presentation: "25g tablet pack",
    dosage: "4 tablets 4 times daily or as directed by the physician",
    overview: "Acidox provides fast relief from hyperacidity and heartburn naturally.",
    benefits: ["Quick acidity relief", "Neutralizes acid", "Reduces burning", "Safe regular use"],
  },
];

// Backward-compatible alias so existing components work without changes
const products = PRODUCT_CATALOG;

const productCategories: Record<string, string> = Object.fromEntries(
  PRODUCT_CATALOG.map((p) => [p.name, p.category])
);

const categories = [
  ["Immunity", "leaf"],
  ["Women�s Health", "heart"],
  ["Skin & Hair", "star"],
  ["Digestion", "shield"],
  ["Stress & Sleep", "leaf"],
  ["Children�s Care", "heart"],
] as const;

const faqs = [
  ["How do I choose the right homeopathic medicine?", "Our qualified doctors can help match a remedy to your symptoms, history, and wellness goals. Book a consultation before beginning any new care plan."],
  ["Are your products authentic and quality checked?", "Yes. Every product is sourced from verified manufacturers and checked for batch details, seals, and quality before dispatch."],
  ["Can I upload an existing prescription?", "Yes. Use the prescription option during consultation and our care team will guide you through the next steps."],
  ["How soon will my order be delivered?", "Most orders are dispatched within 24 hours and delivered in 2�5 business days, depending on your location."],
  ["Is homeopathy safe for children?", "Treatment for children should be selected with professional guidance. Our doctors offer dedicated paediatric consultations."],
];

function Button({ children, tone = "primary", onClick, type = "button" }: { children: ReactNode; tone?: "primary" | "lime" | "light" | "outline"; onClick?: () => void; type?: "button" | "submit" }) {
  return <button type={type} onClick={onClick} className={`btn btn-${tone}`}>{children}</button>;
}

function Header({ showSearch = false, query, setQuery }: { showSearch?: boolean; query?: string; setQuery?: (val: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="nav container">
        <a className="brand" href="#/" aria-label="Bioaradhya home">
          <img src="/logo.jpeg" alt="Bioaradhya Logo" className="brand-logo" />
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#/" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#/shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#/concerns" onClick={() => setMenuOpen(false)}>Health concerns</a>
          <a href="#/about" onClick={() => setMenuOpen(false)}>About us</a>
          <a href="#/contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="nav-actions">
          <Button tone="lime" onClick={() => window.location.hash = '#/contact'}>Book consultation</Button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu"><Icon name={menuOpen ? "close" : "menu"} /></button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about"><a className="brand footer-brand" href="#/"><img src="/logo.jpeg" alt="Bioaradhya Logo" className="brand-logo" /></a><p>A brand of Bioaradhya Private Limited. Modern homeopathy rooted in thoughtful care. Helping families feel better, gently and naturally.</p><div className="social-icons"><button><Icon name="instagram" /></button><button>f</button><button>in</button></div></div>
          <div><h3>Shop</h3><a href="#/shop">Best sellers</a><a href="#/concerns">Health concerns</a><a href="#/shop">Mother tinctures</a><a href="#/shop">Wellness combos</a></div>
          <div><h3>Care</h3><a href="#consult">Book consultation</a><a href="#/about">Our doctors</a><a href="#/about">Upload prescription</a><a href="#/about">Care support</a></div>
          <div><h3>Company</h3><a href="#/about">About us</a><a href="#/about#philosophy">Our philosophy</a><a href="#about">Journal</a><a href="#/contact">Contact</a></div>
          <div><h3>Contact</h3><a href="tel:+919876543210">+91 98765 43210</a><a href="mailto:care@bioaradhya.in">care@bioaradhya.in</a><p>Mon�Sat, 9am�7pm</p></div>
        </div>
        <div className="footer-bottom"><span>� 2026 Bioaradhya Private Limited. All rights reserved.</span><span>Privacy policy &nbsp; Terms of use &nbsp; Shipping policy</span></div>
      </div>
    </footer>
  );
}

function SectionTitle({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: string | ReactNode }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {action && (typeof action === 'string' ? <a href="#/shop" className="text-link">{action} <Icon name="arrow" size={15} /></a> : action)}
    </div>
  );
}

function productUrl(name: string) {
  return `#/product?item=${encodeURIComponent(name)}`;
}

// Add Instagram window type declaration at the top
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

function InstagramFeed() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load Instagram embed script
    const script = document.createElement('script');
    script.src = '//www.instagram.com/embed.js';
    script.async = true;
    document.head.appendChild(script);

    script.onload = () => {
      // Process Instagram embeds
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
      setTimeout(() => setLoading(false), 1500);
    };

    return () => {
      const existingScript = document.querySelector('script[src="//www.instagram.com/embed.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="instagram-feed-container">
      {loading && (
        <div className="social-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="instagram-post-skeleton">
              <div className="skeleton-img" />
            </div>
          ))}
        </div>
      )}
      
      <div className="instagram-embeds-grid" style={{ display: loading ? 'none' : 'grid' }}>
        {/* Instagram Profile Embed - Shows recent posts */}
        <div className="instagram-profile-embed">
          <blockquote 
            className="instagram-media" 
            data-instgrm-permalink="https://www.instagram.com/bioaradhya_homeopathy/"
            data-instgrm-version="14"
            style={{
              background: '#FFF',
              border: 0,
              borderRadius: '3px',
              boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
              margin: '1px auto',
              maxWidth: '100%',
              minWidth: '326px',
              padding: 0,
              width: 'calc(100% - 2px)'
            }}
          >
            <div style={{ padding: '16px' }}>
              <a 
                href="https://www.instagram.com/bioaradhya_homeopathy/" 
                style={{
                  background: '#FFFFFF',
                  lineHeight: 0,
                  padding: '0 0',
                  textAlign: 'center',
                  textDecoration: 'none',
                  width: '100%'
                }}
                target="_blank"
                rel="noopener noreferrer"
              >
                View this profile on Instagram
              </a>
            </div>
          </blockquote>
        </div>
      </div>
      
      {!loading && (
        <div className="instagram-cta">
          <a 
            href="https://www.instagram.com/bioaradhya_homeopathy/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="instagram-follow-btn"
          >
            <Icon name="instagram" size={20} />
            <span>Follow @bioaradhya_homeopathy</span>
          </a>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, onDetailsClick }: { product: typeof products[number]; onDetailsClick: (product: typeof products[number]) => void }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap"><img src={product.image} alt={product.name} /></div>
      <h3>{product.name}</h3>
      <p>{product.use}</p>
      <div className="price-row"><strong>{product.price}</strong></div>
      <button className="btn btn-primary" style={{ width: '100%', minHeight: '38px' }} onClick={() => onDetailsClick(product)}>Details</button>
    </article>
  );
}

function HomePage() {
  const [query, setQuery] = useState("");
  const [currentBanner, setCurrentBanner] = useState(0);

  const bannerImages = [
    '/holistic-homeopathy.png',
    '/natural-homoeopathic-care.png'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
    }, 4000); // Change banner every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const filteredProducts = useMemo(() => products.filter((p) => `${p.name} ${p.use}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="site-shell">
      <Header showSearch={true} query={query} setQuery={setQuery} />

      <main id="top">
        {/* Promotional Banner Slider */}
        <section className="promo-banner-slider">
          <div className="banner-container">
            {bannerImages.map((image, index) => (
              <div
                key={index}
                className={`banner-slide ${index === currentBanner ? 'active' : ''}`}
                style={{ backgroundImage: `url(${image})` }}
              />
            ))}
            
            {/* Navigation Dots */}
            <div className="banner-dots">
              {bannerImages.map((_, index) => (
                <button
                  key={index}
                  className={`banner-dot ${index === currentBanner ? 'active' : ''}`}
                  onClick={() => setCurrentBanner(index)}
                  aria-label={`Go to banner ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              className="banner-arrow banner-arrow-left"
              onClick={() => setCurrentBanner((prev) => (prev - 1 + bannerImages.length) % bannerImages.length)}
              aria-label="Previous banner"
            >
              �
            </button>
            <button
              className="banner-arrow banner-arrow-right"
              onClick={() => setCurrentBanner((prev) => (prev + 1) % bannerImages.length)}
              aria-label="Next banner"
            >
              �
            </button>
          </div>
        </section>

        <section className="hero">
          <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
          <div className="hero-inner container">
            <div className="hero-copy">
              <span className="hero-kicker"><Icon name="leaf" size={15} /> Gentle healing, thoughtfully delivered</span>
              <h1>Your trusted home for <em>holistic healing.</em></h1>
              <p>Authentic homeopathic remedies and expert doctor consultations, made simple for you and your family.</p>
              <div className="hero-buttons">
                <Button tone="lime" onClick={() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" })}>Shop remedies <Icon name="arrow" /></Button>
                <Button tone="outline" onClick={() => document.querySelector("#consult")?.scrollIntoView({ behavior: "smooth" })}>Consult a doctor</Button>
              </div>
            </div>
            <div className="hero-visual">
              <img src={heroMascot} alt="Bioaradhya Mascot" className="hero-team-image" />
            </div>
          </div>
          <div className="trust-strip container">
            <div><Icon name="shield" /><span><strong>Genuine products</strong><small>Verified sourcing</small></span></div>
            <div><Icon name="truck" /><span><strong>Fast delivery</strong><small>Across India</small></span></div>
            <div><Icon name="user" /><span><strong>Expert care</strong><small>Qualified doctors</small></span></div>
            <div><Icon name="leaf" /><span><strong>Gentle wellness</strong><small>Made for every age</small></span></div>
          </div>
        </section>

        <section className="section container" id="concerns">
          <SectionTitle eyebrow="Find your care" title="Shop by health concern" action="View all concerns" />
          <div className="category-grid-wrapper">
            <div className="category-grid">
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={immunityImg} alt="Immunity" /></div>
                <strong>Immunity</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={womensHealthImg} alt="Women's Health" /></div>
                <strong>Women's Health</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={skinHairImg} alt="Skin & Hair" /></div>
                <strong>Skin & Hair</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={digestionImg} alt="Digestion" /></div>
                <strong>Digestion</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={stressSleepImg} alt="Stress & Sleep" /></div>
                <strong>Stress & Sleep</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={childrensCareImg} alt="Children's Care" /></div>
                <strong>Children's Care</strong>
                <small>Explore care →</small>
              </a>
              {/* Duplicate for seamless loop */}
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={immunityImg} alt="Immunity" /></div>
                <strong>Immunity</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={womensHealthImg} alt="Women's Health" /></div>
                <strong>Women's Health</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={skinHairImg} alt="Skin & Hair" /></div>
                <strong>Skin & Hair</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={digestionImg} alt="Digestion" /></div>
                <strong>Digestion</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={stressSleepImg} alt="Stress & Sleep" /></div>
                <strong>Stress & Sleep</strong>
                <small>Explore care →</small>
              </a>
              <a href="#/concerns" className="category-card">
                <div className="category-image-wrapper"><img src={childrensCareImg} alt="Children's Care" /></div>
                <strong>Children's Care</strong>
                <small>Explore care →</small>
              </a>
            </div>
          </div>
        </section>

        <section className="section soft-section" id="shop">
          <div className="container">
            <SectionTitle eyebrow="Loved by our community" title={query ? `Results for "${query}"` : "Top Selling Products"} />
            {filteredProducts.length ? (
              <div>
                <div className="product-grid">{filteredProducts.slice(0, 4).map((product) => <ProductCard key={product.name} product={product} onDetailsClick={(p) => window.location.hash = `/product/${p.name}`} />)}</div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}><a href="#/shop" className="btn btn-primary">View all products <Icon name="arrow" /></a></div>
              </div>
            ) : <div className="empty-state">No remedies found. Try another search.</div>}
          </div>
        </section>

        <section className="promo-section container">
          <article className="promo-card promo-women">
            <div><span className="eyebrow">Women�s wellness</span><h2>Care that grows with you.</h2><p>Personalised support for every stage of womanhood.</p><Button tone="primary">Explore women�s care <Icon name="arrow" /></Button></div>
            <img src="/motherhood-mascot.png" alt="Woman enjoying a calm wellness moment" />
          </article>
          <article className="promo-card promo-stress">
            <div><span className="eyebrow">Stress & sleep</span><h2>Restore your natural rhythm.</h2><p>Gentle support to help you feel calm, rested, and renewed.</p><Button tone="light">Find your remedy <Icon name="arrow" /></Button></div>
            <img src="/stress-sleep-mascot.png" alt="Natural homeopathic wellness bottles" />
          </article>
        </section>

        <section className="section container">
          <SectionTitle eyebrow="Freshly added to our shelves" title="New Arrivals" />
          <div>
            <div className="product-grid">{products.slice(4, 8).map((product) => <ProductCard key={product.name} product={product} onDetailsClick={(p) => window.location.hash = `/product/${p.name}`} />)}</div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}><a href="#/shop" className="btn btn-primary">View all products <Icon name="arrow" /></a></div>
          </div>
        </section>

        <section className="featured-products-section">
          <div className="container">
            <div className="collection-intro">
              <div><span className="eyebrow">Expertly selected</span><h2>Featured Products</h2></div>
            </div>
            <div>
              <div className="product-grid">
                {[products[0], products[2], products[5], products[7]].map((product) => <ProductCard key={`featured-${product.name}`} product={product} onDetailsClick={(p) => window.location.hash = `/product/${p.name}`} />)}
              </div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}><a href="#/shop" className="btn btn-primary">View all products <Icon name="arrow" /></a></div>
            </div>
          </div>
        </section>

        <section className="video-showcase-section">
          <div className="container">
            <SectionTitle 
              eyebrow="See us in action" 
              title="Wellness Stories & Insights" 
            />
            <div className="video-grid">
              <div className="video-card">
                <div className="video-wrapper">
                  <video 
                    controls
                    preload="metadata"
                    className="showcase-video"
                  >
                    <source src="/video 1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
              
              <div className="video-card">
                <div className="video-wrapper">
                  <video 
                    controls
                    preload="metadata"
                    className="showcase-video"
                  >
                    <source src="/video 2.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="special-products-section">
          <div className="special-orb" />
          <div className="container">
            <div className="special-heading">
              <div><span className="eyebrow">Limited-time wellness offers</span><h2>Special Products</h2></div>
            </div>
            <div>
              <div className="product-grid special-product-grid">
                {[products[1], products[3], products[4], products[6]].map((product) => <ProductCard key={`special-${product.name}`} product={product} onDetailsClick={(p) => window.location.hash = `/product/${p.name}`} />)}
              </div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}><a href="#/shop" className="btn btn-primary">View all products <Icon name="arrow" /></a></div>
            </div>
          </div>
        </section>

        <section className="testimonial-section">
          <div className="container">
            <SectionTitle eyebrow="Real stories, real care" title="What our customers say" action="Read all stories" />
            <div className="testimonial-grid">
              <article className="quote-card quote-featured">
                <div className="quote-stars">⭐⭐⭐⭐⭐</div>
                <blockquote>�I finally found care that listens. My doctor explained everything patiently, and my sleep has improved so much in just a few weeks.�</blockquote>
                <div className="reviewer"><span>NS</span><div><strong>Neha Sharma</strong><small>Verified customer � Mumbai</small></div></div>
              </article>
              <article className="story-image"><img src={photos.consult} alt="Pharmacist helping a customer" /><span>Care you can trust, every step of the way.</span></article>
              <article className="metric-card"><strong>96%</strong><span>would recommend Bioaradhya to family and friends</span><div className="mini-rating">4.9 <span>⭐⭐⭐⭐⭐</span></div></article>
            </div>
          </div>
        </section>

        <section className="care-section container" id="consult">
          <article className="doctor-card">
            <div className="doctor-card-copy"><span className="eyebrow">Expert guidance</span><h2>Connect with a homeopathy doctor.</h2><p>Get a private, personalised consultation from the comfort of your home.</p>
              <ul><li><Icon name="check" size={15} /> Qualified practitioners</li><li><Icon name="check" size={15} /> Secure video consultation</li><li><Icon name="check" size={15} /> Thoughtful follow-up care</li></ul>
              <Button tone="lime" onClick={() => window.location.hash = '#/contact'}>Book consultation <Icon name="arrow" /></Button>
            </div>
            <img src="/doctor-mascot.png" alt="Bioaradhya homeopathy specialist" />
          </article>
          <article className="app-card">
            <div><span className="eyebrow">Care on the go</span><h2>Wellness, always within reach.</h2><p>Order remedies, talk to your doctor, and track your health journey in one simple app.</p>
              <div className="store-buttons"><button><small>GET IT ON</small><strong>Google Play</strong></button><button><small>Download on the</small><strong>App Store</strong></button></div>
            </div>
            <div className="phone-mock"><div className="phone-top" /><strong>Good morning, Anaya</strong><small>How are you feeling today?</small><div className="health-ring"><span>82</span></div><div className="phone-bar" /><div className="phone-bar short" /></div>
          </article>
        </section>

        <section className="social-section">
          <div className="container">
            <div className="social-head">
              <SectionTitle eyebrow="Join our community" title="Follow us on Instagram" />
              <a 
                href="https://www.instagram.com/bioaradhya_homeopathy/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="instagram-handle"
              >
                <Icon name="instagram" /> @bioaradhya_homeopathy
              </a>
            </div>
            <InstagramFeed />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about"><a className="brand footer-brand" href="#top"><img src="/logo.jpeg" alt="Bioaradhya Logo" className="brand-logo" /></a><p>A brand of Bioaradhya Private Limited. Modern homeopathy rooted in thoughtful care. Helping families feel better, gently and naturally.</p><div className="social-icons"><button><Icon name="instagram" /></button><button>f</button><button>in</button></div></div>
            <div><h3>Shop</h3><a href="#/shop">Best sellers</a><a href="#/concerns">Health concerns</a><a href="#/shop">Mother tinctures</a><a href="#/shop">Wellness combos</a></div>
            <div><h3>Care</h3><a href="#consult">Book consultation</a><a href="#about">Our doctors</a><a href="#about">Upload prescription</a><a href="#about">Care support</a></div>
            <div><h3>Company</h3><a href="#/about">About us</a><a href="/about#philosophy">Our philosophy</a><a href="#about">Journal</a><a href="#/contact">Contact</a></div>
            <div><h3>Contact</h3><a href="tel:+919876543210">+91 98765 43210</a><a href="mailto:care@bioaradhya.in">care@bioaradhya.in</a><p>Mon�Sat, 9am�7pm</p></div>
          </div>
          <div className="footer-bottom"><span>� 2026 Bioaradhya Private Limited. All rights reserved.</span><span>Privacy policy &nbsp; Terms of use &nbsp; Shipping policy</span></div>
        </div>
      </footer>
    </div>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState("General enquiry");
  const [openFaq, setOpenFaq] = useState(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // EmailJS configuration - No longer needed, using WhatsApp instead
  // const EMAILJS_SERVICE_ID = 'service_fjyhky9';
  // const EMAILJS_OWNER_TEMPLATE_ID = 'template_3v2we0h';
  // const EMAILJS_CUSTOMER_TEMPLATE_ID = 'template_vdf287t';
  // const EMAILJS_PUBLIC_KEY = 'TQM_0miz4pow8QKHE';

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');
    setErrorMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    
    // Get form values
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const message = formData.get('message') as string;
    
    // Format current date and time
    const now = new Date();
    const date = now.toLocaleDateString('en-IN', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    });
    const time = now.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });

    try {
      // Create WhatsApp message
      const whatsappMessage = `*New Enquiry from Bioaradhya Website*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Topic:* ${encodeURIComponent(topic)}%0A*Date & Time:* ${encodeURIComponent(date + ' at ' + time)}%0A*Message:* ${encodeURIComponent(message)}`;
      
      // WhatsApp number: 8171864219 (India format with country code 91)
      const whatsappPhone = '918171864219';
      const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`;
      
      // Open WhatsApp in new window
      window.open(whatsappUrl, '_blank');
      
      // Success
      setFormStatus('success');
      setSubmitted(true);
      form.reset();
      setTopic("General enquiry");

    } catch (error) {
      console.error('Error:', error);
      setFormStatus('error');
      setErrorMessage('Failed to open WhatsApp. Please try again or contact us directly at +91 81718 64219');
    }
  };

  return (
    <div className="site-shell contact-page">
      <Header />

      <main>
        <section className="contact-hero">
          <div className="contact-orb contact-orb-one" />
          <div className="contact-orb contact-orb-two" />
          <div className="container contact-hero-inner">
            <div>
              <span className="hero-kicker"><Icon name="leaf" size={15} /> Thoughtful care begins with a conversation</span>
              <h1>We�re here to help you feel <em>heard.</em></h1>
              <p>Have a question about a remedy, an order, or your care journey? Our friendly wellness team is ready to guide you.</p>
            </div>
            <div className="contact-hero-image">
              <img src={contactTeam} alt="Bioaradhya Care Team" />
            </div>
          </div>
        </section>

        <section className="contact-main container">
          <div className="contact-details">
            <span className="eyebrow">Choose what works for you</span>
            <h2>Connect with our care team.</h2>
            <p className="contact-lead">Real people, thoughtful answers, and no rushed conversations. Reach us through your preferred channel.</p>
            <div className="contact-methods">
              <a className="contact-method" href="tel:+918630375856">
                <span className="method-icon"><Icon name="phone" /></span>
                <span><small>CALL OUR CARE TEAM</small><strong>+91 86303 75856</strong><em>Mon�Sat, 9am�7pm</em></span>
                <Icon name="arrow" />
              </a>
              <a className="contact-method" href="mailto:contact@bioaradhya.com">
                <span className="method-icon method-email">@</span>
                <span><small>EMAIL US</small><strong>contact@bioaradhya.com</strong><em>Replies within 24 hours</em></span>
                <Icon name="arrow" />
              </a>
              <a className="contact-method" href="https://wa.me/918171864219" target="_blank" rel="noreferrer">
                <span className="method-icon method-chat">��</span>
                <span><small>CHAT ON WHATSAPP</small><strong>+91 81718 64219</strong><em>Quick help for orders and products</em></span>
                <Icon name="arrow" />
              </a>
            </div>
            <div className="contact-assurance">
              <Icon name="shield" size={27} />
              <div><strong>Your privacy matters.</strong><p>Every conversation is confidential and handled by trained care specialists.</p></div>
            </div>
          </div>

          <div className="contact-form-card" id="contact-form">
            {submitted ? (
              <div className="form-success-state" style={{
                textAlign: 'center',
                padding: '60px 30px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px'
              }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  backgroundColor: '#d4f4dd',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '10px'
                }}>
                  <Icon name="check" size={35} />
                </div>
                <div>
                  <h2 style={{ fontSize: '28px', marginBottom: '12px', color: '#1a4d2e' }}>Thank you for reaching out!</h2>
                  <p style={{ fontSize: '16px', color: '#5a7c65', lineHeight: '1.6', maxWidth: '500px', margin: '0 auto 24px' }}>
                    We've received your message on WhatsApp. Our Bioaradhya care specialist will respond shortly.
                  </p>
                  <p style={{ fontSize: '14px', color: '#7a9383', marginBottom: '30px' }}>
                    Please check your WhatsApp for our response at +91 81718 64219.
                  </p>
                </div>
                <button 
                  onClick={() => setSubmitted(false)} 
                  style={{
                    padding: '12px 28px',
                    backgroundColor: '#2a5f3f',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1a4d2e'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#2a5f3f'}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="form-heading">
                  <span className="eyebrow">Send us a message</span>
                  <h2>How can we support you?</h2>
                  <p>Share a few details and the right person from our team will get back to you.</p>
                </div>
                <form onSubmit={submitForm} className="contact-form">
                  <div className="field-row">
                    <label><span>Full name</span><input name="name" placeholder="Your full name" required /></label>
                    <label><span>Phone number</span><input name="phone" type="tel" placeholder="+91 00000 00000" required /></label>
                  </div>
                  <label><span>Email address</span><input name="email" type="email" placeholder="you@example.com" required /></label>
                  <fieldset>
                    <legend>What can we help you with?</legend>
                    <div className="topic-options">
                      {["General enquiry", "My order", "Product guidance", "Doctor consultation"].map((item) => (
                        <button type="button" className={topic === item ? "selected" : ""} onClick={() => setTopic(item)} key={item}>
                          {topic === item && <Icon name="check" size={13} />}{item}
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="topic" value={topic} />
                  </fieldset>
                  <label><span>Your message</span><textarea name="message" placeholder="Tell us how we can help..." rows={5} required /></label>
                  <label className="consent-field"><input type="checkbox" required /><span>I agree to be contacted by the Bioaradhya care team regarding this enquiry.</span></label>
                  
                  {formStatus === 'error' && errorMessage && (
                    <div className="form-error-message" style={{ 
                      padding: '12px 16px', 
                      backgroundColor: '#fee', 
                      border: '1px solid #fcc', 
                      borderRadius: '8px', 
                      color: '#c33', 
                      fontSize: '14px',
                      marginBottom: '16px'
                    }}>
                      {errorMessage}
                    </div>
                  )}
                  
                  <Button tone="primary" type="submit" disabled={formStatus === 'sending'}>
                    {formStatus === 'sending' ? 'Sending...' : 'Send message'} <Icon name="arrow" />
                  </Button>
                  <small className="form-footnote"><Icon name="shield" size={13} /> Your information is secure and never shared without permission.</small>
                </form>
              </>
            )}
          </div>
        </section>

        <section className="contact-visit">
          <div className="container visit-grid">
            <div className="visit-copy">
              <span className="eyebrow">Visit Bioaradhya</span>
              <h2>A calm space for better care.</h2>
              <p>Meet our care team, explore authentic remedies, or collect your online order from our flagship wellness centre.</p>
              <div className="address-block">
                <span className="map-pin" />
                <div><strong>Bioaradhya Private Limited</strong><p>B.P/ 78, Brahmpuri Colony, 100, Futa Rd,<br />Saharanpur, Uttar Pradesh 247001</p><a href="https://maps.app.goo.gl/ca7ER4gT22UTPwUYA" target="_blank" rel="noreferrer">Get directions <Icon name="arrow" size={15} /></a></div>
              </div>
              <div className="visit-hours"><span><small>WEEKDAYS</small><strong>9:00am � 7:00pm</strong></span><span><small>SATURDAY</small><strong>10:00am � 5:00pm</strong></span><span><small>SUNDAY</small><strong>Closed</strong></span></div>
            </div>
            <div className="visit-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4128.318066187138!2d77.5303843!3d29.935641599999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eeb687f275b4b%3A0xadbba1a3b8a27282!2sbioaradhya%20private%20limited!5e1!3m2!1sen!2sin!4v1792738037528!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '18px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Bioaradhya Wellness Centre location"
              />
            </div>
          </div>
        </section>

        <section className="faq-section container contact-page-faq" id="faq">
          <div className="faq-intro">
            <span className="eyebrow">Need help?</span>
            <h2>Frequently asked questions.</h2>
            <p>Everything you need to know about our remedies, consultations, and delivery.</p>
            <div className="faq-mascot">
              <img src={faqMascot} alt="Bioaradhya Care Mascot" />
            </div>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <article className={`faq-item ${openFaq === index ? "active" : ""}`} key={question}>
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{String(index + 1).padStart(2, "0")}</span>{question}<b>{openFaq === index ? "-" : "+"}</b></button>
                {openFaq === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="site-shell about-page">
      <Header />

      <main>
        <section className="about-hero">
          <div className="about-hero-ring ring-one" />
          <div className="about-hero-ring ring-two" />
          <div className="container about-hero-grid">
            <div className="about-hero-copy">
              <span className="hero-kicker"><Icon name="leaf" size={15} /> Our story</span>
              <h1>Care that sees the <em>whole you.</em></h1>
              <p>Bioaradhya was created with a simple belief: healthcare should feel personal, gentle, and deeply human.</p>
              <a className="btn btn-lime" href="#story">Discover our journey <Icon name="arrow" /></a>
            </div>
            <div className="about-hero-collage">
              <div className="collage-main"><img src={aboutHeroMascot} alt="Bioaradhya Care Mascots" /></div>
            </div>
          </div>
        </section>

        <section className="about-story container" id="story">
          <div className="story-visual">
            <img src={photos.pharmacy} alt="Bioaradhya pharmacy and care team" />
            <div className="story-seal"><Icon name="leaf" size={25} /><strong>Carefully<br />curated</strong></div>
            <div className="story-caption"><span>01</span><p>Authentic remedies. Qualified guidance. Thoughtful follow-up.</p></div>
          </div>
          <div className="story-copy">
            <span className="eyebrow">How it began</span>
            <h2>Born from a desire to make healing feel more human.</h2>
            <p className="story-lead">Too often, people are treated as symptoms rather than individuals. Bioaradhya began as a response to that experience.</p>
            <p>We set out to create a homeopathy platform where every person feels listened to, every recommendation is thoughtful, and every remedy comes with the confidence of genuine sourcing. From a family�s first question to long-term wellness support, we aim to make each interaction warm, clear, and reassuring.</p>
            <p>Today, Bioaradhya brings authentic homeopathic products and qualified practitioners together in one trusted destination�making holistic care easier to understand and access.</p>
            <div className="signature-line"><span>Built with purpose by</span><strong>Team Bioaradhya</strong></div>
          </div>
        </section>

        <section className="purpose-section" id="philosophy">
          <div className="container">
            <div className="purpose-heading">
              <div><span className="eyebrow">Why we exist</span><h2>Modern care. Timeless principles.</h2></div>
                          </div>
            <div className="purpose-grid">
              <article className="purpose-card purpose-featured">
                <div className="purpose-icon" style={{ width: '240px', height: '240px', marginBottom: '30px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src={purposeImage1} alt="Listen first" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
                <h3>Listen first</h3><p>Good care starts with understanding the person, not simply naming the symptom.</p>
                <div className="purpose-line" />
              </article>
              <article className="purpose-card">
                <div className="purpose-icon" style={{ width: '240px', height: '240px', marginBottom: '30px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src={purposeImage2} alt="Never compromise" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
                <h3>Never compromise</h3><p>From sourcing to service, we hold ourselves to exacting standards of honesty and quality.</p>
                <div className="purpose-line" />
              </article>
              <article className="purpose-card">
                <div className="purpose-icon" style={{ width: '240px', height: '240px', marginBottom: '30px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src={purposeImage3} alt="Heal gently" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
                <h3>Heal gently</h3><p>We believe wellness can be effective without feeling overwhelming, impersonal, or rushed.</p>
                <div className="purpose-line" />
              </article>
              <article className="purpose-card">
                <div className="purpose-icon" style={{ width: '240px', height: '240px', marginBottom: '30px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src={purposeImage4} alt="Stay beside you" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
                <h3>Stay beside you</h3><p>Our relationship does not end at checkout. We support your journey as it evolves.</p>
                <div className="purpose-line" />
              </article>
            </div>
          </div>
        </section>

        <section className="leadership-section container">
          <div className="leadership-intro">
            <span className="eyebrow">Our leadership</span>
            <h2>Vision, grounded in care.</h2>
            <p>Bioaradhya is led by people who believe that building trust is just as important as building a business.</p>
          </div>
          <div className="leader-grid">
            <article className="leader-card leader-primary">
              <div className="leader-portrait">
                <div className="leader-monogram">US</div>
                <span className="leader-leaf"><Icon name="leaf" size={30} /></span>
                <div className="portrait-lines" />
              </div>
              <div className="leader-info">
                <span>FOUNDER & DIRECTOR</span>
                <h3>Mr. Utsav Saini</h3>
                <p>Utsav founded Bioaradhya with a clear vision: to make trusted homeopathic care accessible, transparent, and genuinely centred around people. He leads the company�s strategy, brand, and commitment to an exceptional care experience.</p>
                <blockquote>�Wellness begins when people feel heard, informed, and cared for.�</blockquote>
              </div>
            </article>
            <article className="leader-card">
              <div className="leader-portrait leader-portrait-alt">
                <div className="leader-monogram">MS</div>
                <span className="leader-leaf"><Icon name="shield" size={30} /></span>
                <div className="portrait-lines" />
              </div>
              <div className="leader-info">
                <span>DIRECTOR</span>
                <h3>Mr. Magan Pal Saini</h3>
                <p>Magan Pal brings considered leadership and operational discipline to Bioaradhya. He guides the company�s standards, partnerships, and long-term growth while ensuring every decision remains aligned with its founding values.</p>
                <blockquote>�Trust is earned through consistency, integrity, and care in every detail.�</blockquote>
              </div>
            </article>
          </div>
          <p className="portrait-note">Leadership portraits can be added whenever official photographs are available.</p>
        </section>

        <section className="impact-section">
          <div className="container impact-grid">
            <div className="impact-copy"><span className="eyebrow">Growing with gratitude</span><h2>Small steps. Meaningful impact.</h2><p>Every consultation, order, and conversation helps us build a more thoughtful future for holistic healthcare.</p><a className="btn btn-light" href="#/contact">Connect with us <Icon name="arrow" /></a></div>
            <div className="impact-stats">
              <div><strong>10k<span>+</span></strong><small>families supported</small></div>
              <div><strong>4.9<span>/5</span></strong><small>customer rating</small></div>
              <div><strong>100<span>%</span></strong><small>authentic sourcing</small></div>
              <div><strong>24<span>h</span></strong><small>dispatch commitment</small></div>
            </div>
          </div>
        </section>

        <section className="journey-section container">
          <div className="journey-heading"><span className="eyebrow">The journey so far</span><h2>Building better care, one chapter at a time.</h2></div>
          <div className="timeline">
            <article><span>2021</span><div><strong>The idea takes root</strong><p>Bioaradhya begins with a purpose: make holistic care more personal and trustworthy.</p></div></article>
            <article><span>2022</span><div><strong>Our first families</strong><p>We launch our curated remedy collection and support our first community of customers.</p></div></article>
            <article><span>2024</span><div><strong>Care goes digital</strong><p>Online consultations bring qualified homeopathy guidance into homes across India.</p></div></article>
            <article><span>Today</span><div><strong>A growing wellness community</strong><p>We continue to expand thoughtfully, guided by feedback and grounded in our values.</p></div></article>
          </div>
        </section>

        <section className="about-cta">
          <div className="about-cta-ring" />
          <div className="container"><span className="eyebrow">Your journey, your pace</span><h2>Ready to feel better,<br />gently?</h2><p>Explore trusted remedies or speak with a qualified homeopathy doctor today.</p><div><a className="btn btn-lime" href="#/shop">Explore remedies <Icon name="arrow" /></a><a className="btn btn-outline" href="/#consult">Consult a doctor</a></div></div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const healthConcerns = [
  // Immunity & Infection
  { name: "Immunity support", category: "Immunity", copy: "Natural support to strengthen your body's defense mechanisms and protect against seasonal infections.", tags: ["Immunity", "Protection", "Wellness"], icon: "shield" as IconName, tone: "sage" },
  { name: "Allergies & sinus", category: "Immunity", copy: "Personalised care for sneezing, blocked nose, dust sensitivity, and recurring sinus discomfort.", tags: ["Sneezing", "Allerx", "Sineox"], icon: "leaf" as IconName, tone: "blue" },
  { name: "Infection prevention", category: "Immunity", copy: "Support for the body's natural immune defenses to reduce susceptibility to infections.", tags: ["Infection", "Defense", "Recovery"], icon: "shield" as IconName, tone: "sage" },
  
  // Thyroid & Hormonal
  { name: "Thyroid health", category: "Women's Health", copy: "Natural support for thyroid function, metabolism regulation, and hormonal balance.", tags: ["Thyrodx", "Metabolism", "Energy"], icon: "heart" as IconName, tone: "rose" },
  { name: "Menstrual wellness", category: "Women's Health", copy: "Compassionate care for cycle discomfort, irregularity, hormonal balance, and reproductive health.", tags: ["Mensofit", "Cycle care", "Hormonal"], icon: "heart" as IconName, tone: "peach" },
  { name: "Ovarian health", category: "Women's Health", copy: "Natural support for ovarian health, cyst management, and reproductive wellness.", tags: ["Ovary Cyst", "Reproductive", "Wellness"], icon: "heart" as IconName, tone: "rose" },
  { name: "Leucorrhea care", category: "Women's Health", copy: "Gentle support for women's intimate health and discharge management.", tags: ["Leucor D", "Women's health", "Care"], icon: "heart" as IconName, tone: "peach" },
  
  // Digestive Health
  { name: "Acidity & heartburn", category: "Digestive Care", copy: "Fast relief from hyperacidity, heartburn, and burning sensations with natural remedies.", tags: ["Acidox", "Acidity", "Relief"], icon: "leaf" as IconName, tone: "lime" },
  { name: "Gas & bloating", category: "Digestive Care", copy: "Natural relief from gas, bloating, indigestion, and digestive discomfort.", tags: ["Gas Go", "Bloating", "Comfort"], icon: "leaf" as IconName, tone: "lime" },
  { name: "Liver health", category: "Digestive Care", copy: "Support for liver detoxification, improved digestion, and overall liver wellness.", tags: ["Liver Fit", "Detox", "Digestion"], icon: "leaf" as IconName, tone: "green" },
  { name: "Gallbladder care", category: "Digestive Care", copy: "Natural support for gallbladder health and related digestive discomfort.", tags: ["Gall Bladder", "Digestion", "Support"], icon: "leaf" as IconName, tone: "lime" },
  
  // Skin & Hair
  { name: "Hair fall & growth", category: "Skin & Hair", copy: "Root-cause focused care for hair fall, weak hair, and promoting healthy hair growth.", tags: ["Hair Care", "Hair fall", "Growth"], icon: "star" as IconName, tone: "green" },
  { name: "Skin health & glow", category: "Skin & Hair", copy: "Natural support for clear, healthy, and radiant skin from within.", tags: ["Glow More", "Skin Care", "Radiance"], icon: "star" as IconName, tone: "rose" },
  { name: "Wart removal", category: "Skin & Hair", copy: "Natural solution for removing warts and skin growths safely and effectively.", tags: ["WartX", "Skin growth", "Care"], icon: "star" as IconName, tone: "green" },
  { name: "Leucoderma care", category: "Skin & Hair", copy: "Support for skin pigmentation concerns and vitiligo management.", tags: ["Leucoderma", "Pigmentation", "Skin"], icon: "star" as IconName, tone: "rose" },
  
  // Respiratory Care
  { name: "Respiratory wellness", category: "Respiratory Care", copy: "Support for breathing comfort, respiratory function, and managing breathing difficulties.", tags: ["Ashamax", "Bresto Care", "Breathing"], icon: "leaf" as IconName, tone: "blue" },
  { name: "Cold & cough", category: "Respiratory Care", copy: "Fast relief from cough, cold, throat irritation, and congestion.", tags: ["Cold Care", "Cough", "Relief"], icon: "leaf" as IconName, tone: "blue" },
  { name: "Throat health", category: "Respiratory Care", copy: "Natural relief from throat pain, infections, and irritation.", tags: ["Throatx", "Throat pain", "Care"], icon: "leaf" as IconName, tone: "blue" },
  
  // Mind & Sleep
  { name: "Stress & anxiety", category: "Mind & Sleep", copy: "Natural support for stress management, nervous system health, and emotional balance.", tags: ["NervoMax", "Stress", "Calm"], icon: "heart" as IconName, tone: "lavender" },
  { name: "Migraine & headache", category: "Mind & Sleep", copy: "Effective relief from migraine, severe headaches, and associated symptoms.", tags: ["Migrain", "Headache", "Relief"], icon: "star" as IconName, tone: "lavender" },
  
  // Urinary & Kidney
  { name: "Urinary tract health", category: "Everyday Wellness", copy: "Natural support for urinary tract wellness, UTI management, and comfort.", tags: ["UTI", "UT Fibro", "Care"], icon: "shield" as IconName, tone: "sage" },
  { name: "Kidney stone care", category: "Everyday Wellness", copy: "Help dissolve kidney stones naturally and prevent formation.", tags: ["Stone R", "Kidney", "Prevention"], icon: "shield" as IconName, tone: "sage" },
  
  // Pain & Mobility
  { name: "Joint pain & arthritis", category: "Pain & Mobility", copy: "Natural relief from joint pain, stiffness, inflammation, and improved mobility.", tags: ["Jointos", "Rheumatic P", "Mobility"], icon: "user" as IconName, tone: "sage" },
  { name: "Sciatica & nerve pain", category: "Pain & Mobility", copy: "Relief from sciatic nerve pain, leg discomfort, and radiating pain.", tags: ["Sciatica", "Nerve pain", "Relief"], icon: "user" as IconName, tone: "sage" },
  { name: "Back pain relief", category: "Pain & Mobility", copy: "Natural support for back pain, stiffness, and improved mobility.", tags: ["Backofit", "Back pain", "Comfort"], icon: "user" as IconName, tone: "sage" },
  { name: "Neck & cervical care", category: "Pain & Mobility", copy: "Relief from cervical pain, neck stiffness, and spine health.", tags: ["Cervo Go", "Neck pain", "Care"], icon: "user" as IconName, tone: "sage" },
  
  // Cardiovascular & Metabolic
  { name: "Heart health", category: "Everyday Wellness", copy: "Support for cardiovascular wellness, heart function, and circulation.", tags: ["Heart Care", "Cardiovascular", "Health"], icon: "heart" as IconName, tone: "rose" },
  { name: "Blood pressure", category: "Everyday Wellness", copy: "Natural support for maintaining healthy blood pressure levels.", tags: ["BP Care", "Blood pressure", "Balance"], icon: "shield" as IconName, tone: "sage" },
  { name: "Cholesterol management", category: "Everyday Wellness", copy: "Support for healthy cholesterol levels and cardiovascular wellness.", tags: ["Cholesto Tonic", "Cholesterol", "Heart"], icon: "shield" as IconName, tone: "sage" },
  { name: "Diabetes support", category: "Everyday Wellness", copy: "Natural support for blood sugar management and metabolic health.", tags: ["Diabolox", "Blood sugar", "Support"], icon: "shield" as IconName, tone: "lime" },
  { name: "Weight management", category: "Everyday Wellness", copy: "Natural support for healthy weight management and metabolism.", tags: ["Fat Off", "Weight", "Metabolism"], icon: "leaf" as IconName, tone: "lime" },
  
  // Energy & Vitality
  { name: "Energy & vitality", category: "Everyday Wellness", copy: "Natural boost for energy, stamina, and overall vitality.", tags: ["Power ON", "Energy", "Stamina"], icon: "star" as IconName, tone: "lime" },
  { name: "Detoxification", category: "Everyday Wellness", copy: "Support for natural body detoxification and cleansing.", tags: ["Toxigo", "Detox", "Cleanse"], icon: "leaf" as IconName, tone: "green" },
  
  // Children's Care
  { name: "Children's growth", category: "Children's Care", copy: "Support for healthy physical growth and development in children.", tags: ["Height Up", "Growth", "Children"], icon: "shield" as IconName, tone: "blue" },
  
  // Specialized Care
  { name: "Tumor & growth care", category: "Everyday Wellness", copy: "Natural support for managing abnormal growths with gentle homeopathic care.", tags: ["Tumor", "Growth", "Support"], icon: "shield" as IconName, tone: "sage" },
];

function ConcernsPage() {
  const [activeCategory, setActiveCategory] = useState("All concerns");
  const [concernQuery, setConcernQuery] = useState("");
  const concernCategories = ["All concerns", "Immunity", "Women's Health", "Digestive Care", "Skin & Hair", "Respiratory Care", "Mind & Sleep", "Pain & Mobility", "Everyday Wellness", "Children's Care"];
  const visibleConcerns = healthConcerns.filter((concern) =>
    (activeCategory === "All concerns" || concern.category === activeCategory) &&
    `${concern.name} ${concern.category} ${concern.tags.join(" ")}`.toLowerCase().includes(concernQuery.toLowerCase())
  );

  return (
    <div className="site-shell concerns-page">
      <Header />

      <main>
        <section className="concern-directory container">
          <div className="directory-heading"><div><span className="eyebrow">Find your care</span><h2>Shop by health concern</h2></div><p>Every person experiences health differently. Choose a concern to understand how personalised homeopathic care may support your wellbeing.</p></div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', marginTop: '32px' }}>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={immunityImg} alt="Immunity" /></div>
              <strong>Immunity</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={womensHealthImg} alt="Women's Health" /></div>
              <strong>Women's Health</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={skinHairImg} alt="Skin & Hair" /></div>
              <strong>Skin & Hair</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={digestionImg} alt="Digestion" /></div>
              <strong>Digestion</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={stressSleepImg} alt="Stress & Sleep" /></div>
              <strong>Stress & Sleep</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={childrensCareImg} alt="Children's Care" /></div>
              <strong>Children's Care</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={immunityImg} alt="Respiratory Care" /></div>
              <strong>Respiratory Care</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={digestionImg} alt="Pain & Mobility" /></div>
              <strong>Pain & Mobility</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={skinHairImg} alt="Everyday Wellness" /></div>
              <strong>Everyday Wellness</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={immunityImg} alt="Cardiovascular" /></div>
              <strong>Heart & Circulation</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={digestionImg} alt="Urinary Health" /></div>
              <strong>Urinary Health</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={stressSleepImg} alt="Mental Wellness" /></div>
              <strong>Mental Wellness</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={womensHealthImg} alt="Hormonal Balance" /></div>
              <strong>Hormonal Balance</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={childrensCareImg} alt="Growth & Development" /></div>
              <strong>Growth & Development</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
            <button className="category-card">
              <div className="category-image-wrapper"><img src={skinHairImg} alt="Detox & Cleanse" /></div>
              <strong>Detox & Cleanse</strong>
              <small>Explore care <Icon name="arrow" size={12} /></small>
            </button>
          </div>
        </section>

        <section className="care-pathway"><div className="container">
          <div className="pathway-heading"><span className="eyebrow">Your care, made simple</span><h2>From concern to clarity.</h2><p>No confusion and no rushed decisions—just a thoughtful path designed around you.</p></div>
          <div className="pathway-grid">
            {[
              ["search", "Tell us what's going on", "Choose your concern or share your symptoms with our care team."],
              ["user", "Speak with a doctor", "Your practitioner listens to your history, patterns, and wellness goals."],
              ["leaf", "Receive your care plan", "Get individualised guidance and carefully selected remedies."],
              ["heart", "Feel supported", "Track progress with thoughtful follow-ups and continued guidance."],
            ].map(([icon, title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><Icon name={icon as IconName} /></div><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div></section>

        <section className="concern-feature container">
          <div className="feature-image"><img src="/cheerful-leafy-medicine-bottle-mascot.png" alt="Bioaradhya mascot" /><div><span>⭐⭐⭐⭐⭐</span><strong>Trusted by 10,000+ families</strong></div></div>
          <div className="feature-copy"><span className="eyebrow">Why personalised care matters</span><h2>The same concern can feel different for everyone.</h2><p className="feature-lead">Two people may describe the same symptom, but experience it for entirely different reasons. That's why context matters.</p><p>Homeopathic consultations consider your health history, routines, triggers, sleep, stress, and individual patterns—allowing care to reflect your whole experience.</p><ul><li><Icon name="check" /> Time to explain your complete experience</li><li><Icon name="check" /> Guidance from qualified practitioners</li><li><Icon name="check" /> Care plans that evolve with your progress</li></ul><a className="btn btn-primary" href="/#consult">Book a consultation <Icon name="arrow" /></a></div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ProductDetailsPage() {
  // Fix: Extract query params from hash URL
  const hash = window.location.hash; // e.g., "#/product?item=Thyrodx"
  const queryString = hash.includes('?') ? hash.split('?')[1] : '';
  const requestedName = new URLSearchParams(queryString).get("item");
  const product = products.find((item) => item.name === requestedName) ?? products[0];
  const productIndex = products.indexOf(product);
  // All products now have full detail data in PRODUCT_CATALOG
  const gallery = product.gallery;
  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [activeTab, setActiveTab] = useState("Overview");
  const [openProductFaq, setOpenProductFaq] = useState(0);
  const relatedProducts = products.filter((item) => item.name !== product.name).slice(0, 4);
  
  // Reset active image when product changes
  useEffect(() => {
    setActiveImage(gallery[0]);
    setActiveTab("Overview");
    window.scrollTo(0, 0);
  }, [product.name, gallery]);
  const productFaqs = [
    ["How should I use this product?", "For best results, use only as advised by a qualified homeopathy practitioner. Dosage and frequency may vary according to age, sensitivity, health history, and individual symptoms."],
    ["Can I take it with my current medicines?", "Do not stop or change prescribed medicines without speaking to your treating doctor. Share your current medication list during consultation for personalised guidance."],
    ["How should it be stored?", "Keep the product tightly closed in a cool, dry place away from direct sunlight, strong fragrances, and the reach of children."],
    ["When should I expect results?", "Every person and concern is different. Response time depends on the nature, duration, and intensity of symptoms as well as individual health patterns."],
  ];

  return (
    <div className="site-shell product-page">
      <Header />

      <main>
        <div className="product-breadcrumb container"><a href="#/">Home</a><span>/</span><a href="#/shop">Products</a><span>/</span><strong>{product.name}</strong></div>
        <section className="product-detail container">
          <div className="product-gallery">
            <div className="thumbnail-list">{gallery.map((image, index) => <button className={activeImage === image ? "active" : ""} onClick={() => setActiveImage(image)} key={image}><img src={image} alt={`${product.name} view ${index + 1}`} /></button>)}</div>
            <div className="product-main-image"><span className="product-detail-tag">{product.tag}</span><img src={activeImage} alt={product.name} /><button className="gallery-zoom" aria-label="View larger image"><Icon name="search" size={17} /></button></div>
          </div>
          <div className="product-summary">
            <h1>{product.name}</h1>
            <p className="product-subtitle">{product.use}</p>
            <div className="detail-price"><strong>{product.price}</strong><del>{product.oldPrice}</del><span>Inclusive of all taxes</span></div>
            <div className="detail-divider" />
            <div className="product-highlights">
              <div><span><Icon name="leaf" /></span><div><strong>Gentle formulation</strong><small>Thoughtfully selected for everyday wellness</small></div></div>
              <div><span><Icon name="shield" /></span><div><strong>Quality assured</strong><small>Verified source and batch checked</small></div></div>
              <div><span><Icon name="user" /></span><div><strong>Expert guidance</strong><small>Doctor support whenever you need it</small></div></div>
            </div>
            <div className="product-options">
              <span>Available size</span><div><button className="active">{product.presentation}</button></div>
            </div>
            <div className="product-guidance-box">
              <div><Icon name="user" size={22} /><span><strong>Not sure if this is right for you?</strong><small>Speak with a qualified practitioner for personal guidance.</small></span></div>
              <a className="btn btn-primary" href="#/contact">Book consultation <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        </section>

        <section className="product-information">
          <div className="container">
            <div className="info-tabs">{["Overview", "Benefits", "How to use", "Ingredients & safety", "Good to know"].map((tab) => <button className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)} key={tab}>{tab}</button>)}</div>
            <div className="info-panel">
              {activeTab === "Overview" && <><div><span className="eyebrow">Product overview</span><h2>Everyday wellness, thoughtfully supported.</h2><p>{product.overview}</p><p>Homeopathy is highly individualised. For meaningful guidance, a practitioner considers not only the primary concern but also personal patterns, triggers, routines, and overall wellbeing.</p></div><div className="info-stat-grid"><span><strong>{product.presentation}</strong><small>Net quantity</small></span><span><strong>GMP</strong><small>Quality standard</small></span><span><strong>36 mo</strong><small>Shelf life</small></span><span><strong>India</strong><small>Country of origin</small></span></div></>}
              {activeTab === "Good to know" && <><div><span className="eyebrow">Pro tips</span><h2>Key points for best results.</h2></div><div className="good-to-know-list">{product.goodToKnow && product.goodToKnow.length > 0 ? product.goodToKnow.map((tip) => <div key={tip}><Icon name="leaf" /> <span>{tip}</span></div>) : <div><p>Consult with a qualified homeopathy practitioner for personalized guidance on using this remedy effectively.</p></div>}</div></>}
              {activeTab === "Benefits" && <><div><span className="eyebrow">Potential benefits</span><h2>Designed to complement whole-person care.</h2><p>When selected appropriately by a qualified professional, this remedy may support the following areas as part of an individualised care plan.</p></div><div className="benefit-list">{product.benefits.map((benefit) => <span key={benefit}><Icon name="check" /> {benefit}</span>)}</div></>}
              {activeTab === "How to use" && <><div><span className="eyebrow">Usage guidance</span><h2>Use with clarity and professional advice.</h2><p>Recommended dosage: {product.dosage}</p>{product.howToUse && <p>{product.howToUse}</p>}</div><div className="usage-steps"><span><b>01</b><strong>Consult</strong><small>Share your complete health history.</small></span><span><b>02</b><strong>Follow</strong><small>Use only the advised dose and frequency.</small></span><span><b>03</b><strong>Observe</strong><small>Keep track of changes and responses.</small></span><span><b>04</b><strong>Review</strong><small>Follow up before changing your plan.</small></span></div></>}
              {activeTab === "Ingredients & safety" && <><div><span className="eyebrow">What�s inside</span><h2>Clear information. Responsible use.</h2><p><strong>Composition (Each 5ml Contains):</strong><br /><ul style={{ listStyle: "disc", paddingLeft: "20px", marginTop: "12px" }}>{product.composition.map((ingredient) => <li key={ingredient} style={{ marginBottom: "8px" }}>{ingredient}</li>)}</ul></p></div><div className="safety-detail"><strong>Important safety information</strong><ul><li>Read the label carefully before use.</li><li>Keep away from direct sunlight and strong odours.</li><li>Keep out of reach of children.</li><li>Consult a doctor during pregnancy, breastfeeding, or for chronic conditions.</li></ul></div></>}
            </div>
          </div>
        </section>

        <section className="product-story container">
          <div className="product-story-image"><img src="/reaches your home.png" alt="Quality products that reach your home" /></div>
          <div><span className="eyebrow">The Bioaradhya standard</span><h2>What reaches your home should earn your trust.</h2><p>We work with verified manufacturers and carefully assess product seals, labels, batch details, and storage standards before a product becomes part of our collection.</p><div className="standard-points"><span><b>01</b><strong>Verified sourcing</strong><small>From recognised manufacturers and distributors.</small></span><span><b>02</b><strong>Batch checked</strong><small>Packaging, seals, and details reviewed before dispatch.</small></span><span><b>03</b><strong>Careful handling</strong><small>Stored and packed with product integrity in mind.</small></span></div></div>
        </section>

        <section className="product-faq container"><div><span className="eyebrow">Product questions</span><h2>Good to know.</h2><p>Clear answers for safer, more confident wellness choices.</p><a href="#/contact">Still need help? Contact us <Icon name="arrow" size={15} /></a></div><div className="faq-list">{productFaqs.map(([question, answer], index) => <article className="faq-item" key={question}><button onClick={() => setOpenProductFaq(openProductFaq === index ? -1 : index)}><span>{String(index + 1).padStart(2, "0")}</span>{question}<b>{openProductFaq === index ? "-" : "+"}</b></button>{openProductFaq === index && <p>{answer}</p>}</article>)}</div></section>

        <section className="related-products"><div className="container"><SectionTitle eyebrow="Continue exploring" title="You may also like" action="View all products" /><div className="product-grid">{relatedProducts.map((item) => <ProductCard key={item.name} product={item} />)}</div></div></section>
      </main>

      <Footer />
    </div>
  );
}

function ShopPage() {
  const [shopQuery, setShopQuery] = useState("");
  const [activeShopCategory, setActiveShopCategory] = useState("All products");
  const [sortBy, setSortBy] = useState("Featured");
  const shopCategories = ["All products", "Everyday Wellness", "Immunity", "Digestive Care", "Skin & Hair", "Mind & Sleep", "Pain & Mobility"];
  const displayedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const category = productCategories[product.name];
      return (activeShopCategory === "All products" || category === activeShopCategory) &&
        `${product.name} ${product.use} ${category}`.toLowerCase().includes(shopQuery.toLowerCase());
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === "Price: Low to high") return Number(a.price.replace(/\D/g, "")) - Number(b.price.replace(/\D/g, ""));
      if (sortBy === "Price: High to low") return Number(b.price.replace(/\D/g, "")) - Number(a.price.replace(/\D/g, ""));
      if (sortBy === "Name: A�Z") return a.name.localeCompare(b.name);
      return products.indexOf(a) - products.indexOf(b);
    });
  }, [activeShopCategory, shopQuery, sortBy]);

  return (
    <div className="site-shell shop-page">
      <Header showSearch={true} query={shopQuery} setQuery={setShopQuery} />

      <main>
        <section className="shop-catalogue container">
          <div className="shop-heading"><div><span className="eyebrow">Explore our collection</span><h2>All Products</h2></div></div>
          <p style={{ marginBottom: "24px", fontSize: "14px", color: "#66736f", lineHeight: "1.6" }}>Every product in our collection is selected for quality, authenticity, and its place in a considered wellness journey.</p>
          <div className="shop-mobile-search" style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "12px", backgroundColor: "#f2f5f2", border: "1px solid #e7ebe8", borderRadius: "12px", padding: "12px 16px", maxWidth: "600px" }}><Icon name="search" /><input value={shopQuery} onChange={(event) => setShopQuery(event.target.value)} placeholder="Search all products..." style={{ border: "none", outline: "none", backgroundColor: "transparent", flex: 1, fontSize: "14px", color: "#10241f" }} /></div>
          <div className="shop-category-tabs">{shopCategories.map((category) => <button className={activeShopCategory === category ? "active" : ""} onClick={() => setActiveShopCategory(category)} key={category}>{category}</button>)}</div>
          <div className="catalogue-toolbar"><span><strong>{displayedProducts.length}</strong> products found</span><div><label htmlFor="sort-products">Sort by</label><select id="sort-products" value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option>Featured</option><option>Price: Low to high</option><option>Price: High to low</option><option>Name: A�Z</option></select></div></div>
          {displayedProducts.length ? <div className="shop-product-grid">{displayedProducts.map((product) => <div className="shop-product-item" key={product.name}><span className="shop-category-label">{productCategories[product.name]}</span><ProductCard product={product} /></div>)}</div> : <div className="shop-empty"><span><Icon name="search" size={28} /></span><h3>No products found</h3><p>Try another search or explore all categories.</p><Button onClick={() => { setShopQuery(""); setActiveShopCategory("All products"); }}>View all products</Button></div>}
        </section>

        <section className="shop-guidance">
          <div className="container shop-guidance-grid"><div className="shop-guidance-image"><img src="/doctor-mascot.png" alt="Bioaradhya wellness specialist" /><span><i /> Doctors available today</span></div><div><span className="eyebrow">Need help choosing?</span><h2>You don�t have to figure it out alone.</h2><p>Homeopathy is personal. Speak with a qualified practitioner who can understand your symptoms, history, and wellness goals before suggesting the right next step.</p><ul><li><Icon name="check" /> Private one-to-one consultation</li><li><Icon name="check" /> Personalised care guidance</li><li><Icon name="check" /> Thoughtful follow-up support</li></ul><a className="btn btn-lime" href="/#consult">Consult a doctor <Icon name="arrow" /></a></div></div>
        </section>

        <section className="shop-categories container">
          <SectionTitle eyebrow="Shop your way" title="Explore by wellness need" action="View health concerns" />
          <div className="category-grid-wrapper">
            <div className="category-grid">
              <button className="category-card">
                <div className="category-image-wrapper"><img src={immunityImg} alt="Immunity" /></div>
                <strong>Immunity</strong>
                <small>Explore care <Icon name="arrow" size={12} /></small>
              </button>
              <button className="category-card">
                <div className="category-image-wrapper"><img src={womensHealthImg} alt="Women's Health" /></div>
                <strong>Women's Health</strong>
                <small>Explore care <Icon name="arrow" size={12} /></small>
              </button>
              <button className="category-card">
                <div className="category-image-wrapper"><img src={skinHairImg} alt="Skin & Hair" /></div>
                <strong>Skin & Hair</strong>
                <small>Explore care <Icon name="arrow" size={12} /></small>
              </button>
              <button className="category-card">
                <div className="category-image-wrapper"><img src={digestionImg} alt="Digestion" /></div>
                <strong>Digestion</strong>
                <small>Explore care <Icon name="arrow" size={12} /></small>
              </button>
              <button className="category-card">
                <div className="category-image-wrapper"><img src={stressSleepImg} alt="Stress & Sleep" /></div>
                <strong>Stress & Sleep</strong>
                <small>Explore care <Icon name="arrow" size={12} /></small>
              </button>
              <button className="category-card">
                <div className="category-image-wrapper"><img src={childrensCareImg} alt="Children's Care" /></div>
                <strong>Children's Care</strong>
                <small>Explore care <Icon name="arrow" size={12} /></small>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid"><div className="footer-about"><a className="brand footer-brand" href="#/"><img src="/logo.jpeg" alt="Bioaradhya Logo" className="brand-logo" /></a><p>A brand of Bioaradhya Private Limited. Modern homeopathy rooted in thoughtful care. Helping families feel better, gently and naturally.</p><div className="social-icons"><button><Icon name="instagram" /></button><button>f</button><button>in</button></div></div><div><h3>Shop</h3><a href="#/shop">All products</a><a href="#/shop">Best sellers</a><a href="#/concerns">Health concerns</a><a href="#/shop">Wellness combos</a></div><div><h3>Care</h3><a href="/#consult">Book consultation</a><a href="#/about">Our doctors</a><a href="#/contact">Care support</a></div><div><h3>Company</h3><a href="#/about">About us</a><a href="/about#philosophy">Our philosophy</a><a href="#/contact">Contact</a></div><div><h3>Contact</h3><a href="tel:+919876543210">+91 98765 43210</a><a href="mailto:care@bioaradhya.in">care@bioaradhya.in</a><p>Mon�Sat, 9am�7pm</p></div></div>
          <div className="footer-bottom"><span>� 2026 Bioaradhya Private Limited. All rights reserved.</span><span>Privacy policy &nbsp; Terms of use &nbsp; Shipping policy</span></div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.slice(1) || "/";
    return hash;
  });

  useState(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash.slice(1) || "/");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  });

  if (currentPage === "/contact") return <ContactPage />;
  if (currentPage === "/about") return <AboutPage />;
  if (currentPage === "/concerns") return <ConcernsPage />;
  if (currentPage.startsWith("/product")) return <ProductDetailsPage />;
  if (currentPage === "/shop") return <ShopPage />;
  return <HomePage />;
}

export default App;




