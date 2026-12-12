export interface CollectionCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fabricNote: string;
  image: string;
  imageAlt: string;
  layoutVariant: "tall" | "wide" | "portrait" | "compact" | "featured";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  isGenerated: boolean;
}

export interface SocialLinkConfig {
  label: string;
  href: string;
}

export const BOUTIQUE_CONFIG = {
  brand: {
    name: "MADAM SA BOUTIQUE",
    displayLineOne: "MADAM SA",
    displayLineTwo: "B O U T I Q U E",
    tagline: "Elegance in Every Detail.",
    announcement: "Discover timeless elegance in Old Panvel, Maharashtra.",
    registeredNote: "Registered since 2019 · Old Panvel, Maharashtra",
    siteUrl: "https://madamsaboutique.in",
  },
  legal: {
    legalBusinessName: "HITESHKUMAR S KOTHARI (HUF)",
    representative: "Hiteshkumar Sukanraj Kothari",
    designation: "Karta",
    gstin: "27AADHH9132F1ZD",
    gstRegistrationDate: "7 October 2019",
    businessType: "Fashion Boutique",
    registrationType: "Regular",
  },
  address: {
    line1: "Shop No. 12, Plot 123, MCCH Society,",
    line2: "Opp. MTNL, Old Panvel, Raigad,",
    line3: "Maharashtra – 410206, India.",
    full: "Shop No. 12, Plot 123, MCCH Society, Opp. MTNL, Old Panvel, Raigad, Maharashtra – 410206, India.",
    locality: "Old Panvel",
    city: "Panvel",
    district: "Raigad",
    region: "Maharashtra",
    postalCode: "410206",
    country: "IN",
  },
  // Keep optional unconfirmed contact details null/empty; UI hides them automatically until verified.
  contact: {
    phone: null as string | null,
    whatsapp: null as string | null,
    email: null as string | null,
    openingHours: null as string | null,
    socialLinks: [] as SocialLinkConfig[],
  },
  maps: {
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "Madam Sa Boutique, Shop No. 12, Plot 123, MCCH Society, Opp. MTNL, Old Panvel, Raigad, Maharashtra 410206, India"
      ),
    embedUrl:
      "https://maps.google.com/maps?q=" +
      encodeURIComponent(
        "Shop No. 12, Plot 123, MCCH Society, Opp. MTNL, Old Panvel, Raigad, Maharashtra 410206, India"
      ) +
      "&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Collections", href: "#collections" },
    { label: "Gallery", href: "#gallery" },
    { label: "Visit Us", href: "#visit-us" },
  ],
  hero: {
    label: "THE ART OF ELEGANCE",
    headingLine1: "Style That Speaks.",
    headingLine2: "Elegance That Stays.",
    description:
      "Discover a world of timeless style, beautiful details, and effortless elegance at Madam Sa Boutique.",
    primaryCta: "Explore Collections",
    secondaryCta: "Visit Our Boutique",
    image: "/images/hero-editorial.webp",
    imageAlt:
      "Editorial fashion inspiration featuring an Indian woman in a deep burgundy embroidered silk ethnic outfit beneath a warm ivory heritage archway",
  },
  about: {
    label: "THE MADAM SA EXPERIENCE",
    heading: "Fashion is more than what you wear.",
    description:
      "At Madam Sa Boutique, we celebrate individuality, confidence, and the beauty of personal style. Discover fashion inspiration that brings together timeless elegance and contemporary expression.",
    primaryImage: "/images/about-atelier.webp",
    primaryImageAlt:
      "Curated Indian silk, organza, and handloom textiles in warm ivory, dusty rose, and royal burgundy draped over a carved console",
    detailImage: "/images/about-fabric-detail.webp",
    detailImageAlt:
      "Macro detail of finely embroidered deep wine burgundy silk and warm ivory chanderi textiles with champagne gold zari floral threadwork",
  },
  collectionsSection: {
    label: "STYLE INSPIRATION",
    heading: "Find Your Signature Style",
    description:
      "Inspiration for every mood, every moment, and every occasion.",
    disclaimer:
      "Editorial style inspiration curated to reflect the boutique aesthetic.",
  },
  // Proposed categories — easy to edit, reorder, or remove once store inventory is confirmed.
  collections: [
    {
      id: "ethnic-elegance",
      title: "Ethnic Elegance",
      subtitle: "Heritage Drapes",
      description: "Traditional Indian fashion inspiration.",
      fabricNote: "Ivory silk, antique zari borders & classic weaves",
      image: "/images/collection-ethnic.webp",
      imageAlt:
        "Indian woman styled in a classic ivory and antique champagne gold Banarasi silk saree beside a warm sandstone pillar",
      layoutVariant: "tall",
    },
    {
      id: "festive-edit",
      title: "Festive Edit",
      subtitle: "Celebration Styling",
      description: "Rich fabrics and celebration-inspired styling.",
      fabricNote: "Luminous silk textures, metallic accents & rich hues",
      image: "/images/collection-festive.webp",
      imageAlt:
        "Festive Indian ethnic fashion inspiration featuring richly embroidered textiles and luminous celebration styling",
      layoutVariant: "wide",
    },
    {
      id: "contemporary-chic",
      title: "Contemporary Chic",
      subtitle: "Modern Silhouettes",
      description: "Modern and sophisticated fashion.",
      fabricNote: "Tailored ivory raw silk & fluid champagne drapes",
      image: "/images/collection-contemporary.webp",
      imageAlt:
        "Indian fashion model in a tailored warm ivory raw-silk jacket layered over a draped champagne silk tunic and trousers",
      layoutVariant: "portrait",
    },
    {
      id: "everyday-grace",
      title: "Everyday Grace",
      subtitle: "Effortless Refinement",
      description: "Refined and effortless everyday looks.",
      fabricNote: "Breathable handloom weaves & delicate tonal threadwork",
      image: "/images/collection-everyday.webp",
      imageAlt:
        "Refined everyday Indian fashion inspiration in soft breathable fabrics and subtle understated styling",
      layoutVariant: "compact",
    },
    {
      id: "occasion-wear",
      title: "Occasion Wear",
      subtitle: "Evening Statements",
      description: "Elegant styling for special moments.",
      fabricNote: "Deep royal wine velvet, silk & fine zari embroidery",
      image: "/images/collection-occasion.webp",
      imageAlt:
        "Indian model wearing a regal deep royal-wine silk and velvet anarkali ensemble with champagne gold border embroidery",
      layoutVariant: "featured",
    },
  ] satisfies CollectionCategory[],
  editorial: {
    label: "SIGNATURE EDITORIAL",
    headingLine1: "Every Detail.",
    headingLine2: "A Statement of Grace.",
    description:
      "Celebrate your individuality through the beauty of personal style.",
    cta: "Discover the Boutique",
    image: "/images/editorial-campaign.webp",
    imageAlt:
      "Full-width Indian fashion campaign inspiration showcasing flowing silk textures in warm natural light",
  },
  experience: {
    label: "OUR PHILOSOPHY",
    heading: "Made for Your Moments",
    features: [
      {
        id: "timeless-elegance",
        title: "Timeless Elegance",
        description:
          "Silhouettes and textures drawn from enduring Indian aesthetics that remain graceful beyond passing trends.",
      },
      {
        id: "individual-style",
        title: "Individual Style",
        description:
          "Thoughtful fashion perspectives designed to highlight personal confidence, poise, and natural expression.",
      },
      {
        id: "beautiful-details",
        title: "Beautiful Details",
        description:
          "An appreciation for delicate borders, refined finishes, and tactile textiles that elevate every look.",
      },
      {
        id: "occasion-inspiration",
        title: "Occasion Inspiration",
        description:
          "Curated style directions ranging from serene everyday wear to luminous festive and evening moments.",
      },
    ],
  },
  gallerySection: {
    label: "EDITORIAL MOODBOARD",
    heading: "A World of Style & Inspiration",
    captionNote:
      "Curated fashion photography and textile studies presented as visual style inspiration.",
  },
  gallery: [
    {
      id: "gallery-1",
      title: "Champagne Couture Study",
      category: "Indian Ethnic Fashion",
      caption: "Intricately embellished champagne couture against textured ivory plaster.",
      image: "/images/gallery-1.webp",
      imageAlt: "Indian fashion model in champagne-gold embroidered lehenga against warm ivory plaster wall",
      aspectClass: "aspect-[3/4]",
      isGenerated: false,
    },
    {
      id: "gallery-2",
      title: "Warm Ivory Silk Drape",
      category: "Silk & Textured Fabrics",
      caption: "Fluid ivory silk folds catching soft natural daylight.",
      image: "/images/gallery-2.webp",
      imageAlt: "Smooth draped warm ivory silk fabric folds in soft studio light",
      aspectClass: "aspect-[3/2]",
      isGenerated: false,
    },
    {
      id: "gallery-3",
      title: "Artisanal Zari & Threadwork",
      category: "Fine Embroidery",
      caption: "Handworked metallic zari motifs and delicate bead detailing on deep crimson textile.",
      image: "/images/gallery-3.webp",
      imageAlt: "Close-up of intricate traditional Indian zari and beadwork embroidery on deep crimson fabric",
      aspectClass: "aspect-square",
      isGenerated: false,
    },
    {
      id: "gallery-4",
      title: "Architectural Daywear",
      category: "Contemporary Fashion",
      caption: "Embroidered rust cotton-silk kurta framed by classic panelled woodwork.",
      image: "/images/gallery-4.webp",
      imageAlt: "Indian woman in embroidered terracotta kurta beside a carved heritage ivory doorway",
      aspectClass: "aspect-[2/3]",
      isGenerated: false,
    },
    {
      id: "gallery-5",
      title: "Luminous Handloom & Gold",
      category: "Silk & Textured Fabrics",
      caption: "Lustrous golden silk paired with raw natural handwoven textures.",
      image: "/images/gallery-5.webp",
      imageAlt: "Golden silk drapery paired with natural handwoven jute-linen textile texture",
      aspectClass: "aspect-[3/2]",
      isGenerated: false,
    },
    {
      id: "gallery-6",
      title: "Heirloom Ruby & Zari",
      category: "Fashion Accessories",
      caption: "Antique gold pendant resting against woven golden silk saree borders.",
      image: "/images/gallery-6.webp",
      imageAlt: "Antique gold and deep ruby pendant paired with woven golden silk saree border",
      aspectClass: "aspect-[3/4]",
      isGenerated: false,
    },
    {
      id: "gallery-7",
      title: "Golden Hour Festive Look",
      category: "Festive Styling",
      caption: "Richly embroidered festive lehenga bathed in warm sunset light.",
      image: "/images/gallery-7.webp",
      imageAlt: "Indian woman styled in a richly embroidered festive ensemble at golden hour",
      aspectClass: "aspect-[4/5]",
      isGenerated: false,
    },
    {
      id: "gallery-8",
      title: "Antique Jhumka Detail",
      category: "Editorial Portrait",
      caption: "Delicate pearl-clustered antique gold jhumka in soft evening light.",
      image: "/images/gallery-8.webp",
      imageAlt: "Close-up editorial portrait of an Indian antique gold and pearl jhumka earring",
      aspectClass: "aspect-[4/5]",
      isGenerated: false,
    },
  ] satisfies GalleryItem[],
  visit: {
    label: "OUR BOUTIQUE IN OLD PANVEL",
    heading: "Your Next Style Discovery Awaits.",
    description:
      "Visit Madam Sa Boutique in Old Panvel and discover your next fashion inspiration.",
    ctaDirections: "Get Directions",
  },
} as const;
