export const SUHI_BRAND = {
  name: "SUHI",
  legalName: "SHOP SUHI",
  tagline: "A little bold. A lot of Suhi.",
  subTagline: "Contemporary Indian fashion rooted in Jaipur craftsmanship: handcrafted, made-to-order pieces for women who make their own rules.",
  location: "Jaipur, Rajasthan, India",
  email: "contact@shopsuhi.com",
  whatsappNumber: "+91 9251244670",
  whatsappDisplay: "+91 92512 44670",
  whatsappUrl: "https://wa.me/919251244670?text=Hii+Suhi%2C+I+need+your+assistance",
  workingHours: "Mon to Sat: 10:30 AM to 5:30 PM IST",
  freeShippingThreshold: 1499,
  instagramUrl: "https://www.instagram.com/shopsuhi?igsh=cnRqcWxnNGp4aTFr&utm_source=qr",
  instagramHandle: "@shopsuhi",
  pinterestUrl: "https://www.pinterest.com/shopsuhi/_created",
  logoUrl: "https://shopsuhi.com/cdn/shop/files/SUHI_LOGO-2.png",
  sizeChartImage: "https://shopsuhi.com/cdn/shop/files/sizechart_xxs-xxl.webp",
};

export const ANNOUNCEMENTS = [
  "Free standard shipping across India above ₹1,499, made to order in Jaipur",
  "Free custom length on prepaid orders when requested on WhatsApp (+91 92512 44670)",
  "New drops: Vanilla Top, Jamun Top, and Desert Rose Edit starting at ₹890",
];

export const HERO_CAMPAIGNS = [
  {
    id: "vacation-wardrobe",
    eyebrow: "Summer Somewhere",
    headline: "A little bold.\nA lot of Suhi.",
    description:
      "Hand block printed cottons and soft boned corsets, crafted to order in Jaipur from ₹890.",
    ctaLabel: "Shop the collection",
    ctaHref: "/shop",
    secondaryLabel: "Our Jaipur story",
    secondaryHref: "/about",
    image: "https://shopsuhi.com/cdn/shop/files/web5.webp",
    accentImage: "https://shopsuhi.com/cdn/shop/files/black_current_ai2.webp",
    collectionBadge: "Vacation Wardrobe",
  },
  {
    id: "madam-unsanskari",
    eyebrow: "Statement Silhouettes",
    headline: "Madam\nUn-Sanskari.",
    description:
      "Kantha embroidery, backless tie-ups, and Jaipur craft made to turn heads from brunch to midnight.",
    ctaLabel: "Explore the edit",
    ctaHref: "/collections/madam-unsanskari",
    secondaryLabel: "Shop bestsellers",
    secondaryHref: "/collections/bestseller",
    image: "https://shopsuhi.com/cdn/shop/files/2_0e28420d-5800-4596-b2ed-d69b353b8313.webp",
    accentImage: "https://shopsuhi.com/cdn/shop/files/black-moonflower-dress-9912115.webp",
    collectionBadge: "Madam Un-Sanskari",
  },
  {
    id: "tattva-craft",
    eyebrow: "Earthy Block Prints",
    headline: "Made for the\nDesi Baddie.",
    description:
      "Bagru hand block prints on double-lined breathable cotton, shaped into structured corsets and halters.",
    ctaLabel: "Discover Tattva",
    ctaHref: "/collections/tattva-2-1",
    secondaryLabel: "Shop steal deals",
    secondaryHref: "/collections/discounted",
    image: "https://shopsuhi.com/cdn/shop/files/tattva_ban.webp",
    accentImage: "https://shopsuhi.com/cdn/shop/files/BROWNROHISIDE-SLITBACKLESSTOP2_41675a46-6b42-43d2-81f6-8844b1c99ce1.webp",
    collectionBadge: "Tattva Craft",
  },
];

export const CATEGORY_EDITS = [
  {
    title: "Tops",
    subtitle: "Backless halters, soft corsets, and kurta crops",
    countLabel: "28 styles, from ₹890",
    href: "/collections/tops",
    image: "https://shopsuhi.com/cdn/shop/files/pearl_corset_7.webp",
    badge: "Tops edit",
  },
  {
    title: "Dresses",
    subtitle: "Kantha minis, Bagru prints, and flared silhouettes",
    countLabel: "5 styles, from ₹1,990",
    href: "/collections/dresses",
    image: "https://shopsuhi.com/cdn/shop/files/black_current_ai2.webp",
    badge: "Most loved",
  },
  {
    title: "Co-ords",
    subtitle: "Matching elephant-motif block printed sets",
    countLabel: "Matching sets at ₹2,990",
    href: "/collections/co-ords",
    image: "https://shopsuhi.com/cdn/shop/files/suhi-desert-rose-coord-set-front_a1d23f65-dda3-4755-a5d6-01546e457ca8.webp",
    badge: "Statement sets",
  },
  {
    title: "Skirts & Skorts",
    subtitle: "Tie-up front panels with hidden shorts comfort",
    countLabel: "Block printed at ₹1,590",
    href: "/collections/skirts",
    image: "https://shopsuhi.com/cdn/shop/files/suhi-desert-rose-coord-set-skort.webp",
    badge: "Travel ready",
  },
];

export const ATTITUDE_EDITS = [
  {
    title: "Madam Un-Sanskari",
    tagline: "Log kya kahenge? Let them stare.",
    description: "Padded dresses, pearl shifli corsets, and bold silhouettes for unapologetic main-character energy.",
    href: "/collections/madam-unsanskari",
    image: "https://shopsuhi.com/cdn/shop/files/midnight_corset_1.webp",
  },
  {
    title: "Tattva",
    tagline: "Earthy Indian craft, refined.",
    description: "Screen-printed kurta halters, soft-boned Aru corsets, and double-lined cotton tops.",
    href: "/collections/tattva-2-1",
    image: "https://shopsuhi.com/cdn/shop/files/7_70117f1f-8bc3-44ea-b71d-90dab7da901b.webp",
  },
  {
    title: "Tropical Ties",
    tagline: "Manual tie-dye, zero repeats.",
    description: "Hand-dyed by local artisans on butter-soft rayon so no two pieces are identical.",
    href: "/collections/tropical-ties",
    image: "https://shopsuhi.com/cdn/shop/files/nia-pink-y2k-top-8352112.jpg",
  },
];

export interface SquadLook {
  id: string;
  customerName: string;
  caption: string;
  location: string;
  productHandle: string;
  productTitle: string;
  posterImage: string;
  videoUrl: string | null;
}

export const SUHI_SQUAD_LOOKS: SquadLook[] = [
  {
    id: "squad-1",
    customerName: "Saloni",
    caption: "Blue & green wildflowers in soft double-lined cotton with pockets.",
    location: "Goa Getaway",
    productHandle: "side-tie-dress-white",
    productTitle: "White Wildflower Dress",
    posterImage: "https://shopsuhi.com/cdn/shop/files/saloni_wildflower.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/ffb59d111e054fa9b57b5c319a447faa/ffb59d111e054fa9b57b5c319a447faa.HD-1080p-2.5Mbps-90993574.mp4",
  },
  {
    id: "squad-2",
    customerName: "Arundhati",
    caption: "Custom length Bagru hand-block printed Moonflower dress for a birthday trip.",
    location: "Udaipur Birthday",
    productHandle: "side-tie-dress-black",
    productTitle: "Black Moonflower Dress",
    posterImage: "https://shopsuhi.com/cdn/shop/files/moonflowerdress_12.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/521f27b9449d4c52a3251faf04a5d3da/521f27b9449d4c52a3251faf04a5d3da.HD-1080p-2.5Mbps-92304291.mp4",
  },
  {
    id: "squad-3",
    customerName: "Bhagyashree",
    caption: "Kantha embroidered cotton with built-in soft padding, ideal for date night.",
    location: "Date Night Edit",
    productHandle: "black-current-dress",
    productTitle: "Black Current Dress (Padded)",
    posterImage: "https://shopsuhi.com/cdn/shop/files/black_current_ai2.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/988e692aa9dc44619f4c59195f043b10/988e692aa9dc44619f4c59195f043b10.HD-1080p-2.5Mbps-89091487.mp4",
  },
  {
    id: "squad-4",
    customerName: "Bhoomi",
    caption: "Corset side tie-ups & sweetheart neckline that moves from brunch to sunset.",
    location: "Jaipur Summer",
    productHandle: "side-tie-dress-black",
    productTitle: "Black Moonflower Dress",
    posterImage: "https://shopsuhi.com/cdn/shop/files/Bhoomi_moonflower.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/02429ce0eb714ef0b9e050b99bea2f81/02429ce0eb714ef0b9e050b99bea2f81.HD-1080p-2.5Mbps-91009492.mp4",
  },
  {
    id: "squad-5",
    customerName: "Melisa",
    caption: "Softly padded cotton dress with an easy stretchable waist.",
    location: "Weekend Escape",
    productHandle: "blue-current-dress",
    productTitle: "Blue Current Dress (Padded)",
    posterImage: "https://shopsuhi.com/cdn/shop/files/bluecurrent_2.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/e71a8976e53d41038e5aaa51641d23f6/e71a8976e53d41038e5aaa51641d23f6.HD-1080p-2.5Mbps-90993575.mp4",
  },
  {
    id: "squad-6",
    customerName: "Vaishnavi",
    caption: "Cute waist bow tie-up on rich berry Jamun cotton.",
    location: "College & Brunch",
    productHandle: "jamun-top",
    productTitle: "Jamun Top",
    posterImage: "https://shopsuhi.com/cdn/shop/files/Jamun_front_bhoomi.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/69975f84ea7d4cb697e5530503d84ff2/69975f84ea7d4cb697e5530503d84ff2.HD-1080p-2.5Mbps-90997193.mp4",
  },
  {
    id: "squad-7",
    customerName: "Sophia",
    caption: "Wildflower motifs with breathable cotton lining for all-day celebrations.",
    location: "Manali Diaries",
    productHandle: "side-tie-dress-white",
    productTitle: "White Wildflower Dress",
    posterImage: "https://shopsuhi.com/cdn/shop/files/white-wildflower-dress-9035413.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/d68bcb642bfb494dbb613182dc4c28c5/d68bcb642bfb494dbb613182dc4c28c5.HD-1080p-2.5Mbps-88311008.mp4",
  },
  {
    id: "squad-8",
    customerName: "Suhi Studio",
    caption: "Elephant block-printed top & hidden-shorts skort matching set.",
    location: "Desert Rose Edit",
    productHandle: "desert-rose-set-padded",
    productTitle: "Desert Rose Set",
    posterImage: "https://shopsuhi.com/cdn/shop/files/suhi-desert-rose-coord-set-side-back_8a57010c-2c16-4c64-9761-8c1b82f078f8.webp",
    videoUrl: "https://shopsuhi.com/cdn/shop/videos/c/vp/9d571693d6bf408ba5321fab11773581/9d571693d6bf408ba5321fab11773581.HD-1080p-2.5Mbps-91091701.mp4",
  },
];

export const ABOUT_STORY = {
  heroImage1: "https://shopsuhi.com/cdn/shop/files/11.webp",
  heroImage2: "https://shopsuhi.com/cdn/shop/files/10.webp",
  headline: "Rooted in Jaipur. Made for women who make their own rules.",
  leadQuote:
    "We are not ethnic wear. We are not fusion. We are not fast fashion with Indian motifs placed on top. We are what happens when craft is taken seriously instead of treated like decoration.",
  founderOriginTitle: "Named after two women: Sudha and Priyanshi.",
  founderOriginParagraphs: [
    "Suhi is named after two women: Sudha, Priyanshi's mother, and Priyanshi herself. Textiles were never new to her, because she grew up around fabric. Her mother designs, and her father has worked in textiles as long as she can remember.",
    "She spent afternoons in her mother's boutique watching tailors turn sketches into finished garments, began sewing as a teenager, and built her own small-batch label from that studio.",
  ],
  philosophyTitle: "We work slow, on purpose.",
  philosophyParagraphs: [
    "Every piece is made to order by hand by tailors we know and trust, rather than rushed through a factory line.",
    "If it takes longer, it is because the garment is being stitched properly for you.",
  ],
  crafts: [
    {
      name: "Bagru Hand Block Print",
      detail: "Authentic hand-stamped wooden block prints crafted in Bagru, Rajasthan on pure breathable cotton.",
      tag: "Heritage Craft",
    },
    {
      name: "Kantha Threadwork",
      detail: "Textured running-stitch embroidery paired with geometric motifs and soft double-lined cotton.",
      tag: "Artisan Stitch",
    },
    {
      name: "Soft-Boned Corsetry",
      detail: "Sculpted waist silhouettes using soft cotton boning instead of poky plastic, giving comfort all night.",
      tag: "Signature Fit",
    },
    {
      name: "Manual Artisan Tie-Dye",
      detail: "Hand-dyed butter-soft rayon where natural dye variations make every Tropical Ties garment one of a kind.",
      tag: "Zero Repeats",
    },
  ],
};

export const SIZE_CHART_DATA = [
  { size: "2XS", bust: '30"', waist: '24"', hip: '34"' },
  { size: "XS", bust: '32"', waist: '26"', hip: '36"' },
  { size: "S", bust: '34"', waist: '28"', hip: '38"' },
  { size: "M", bust: '36"', waist: '30"', hip: '40"' },
  { size: "L", bust: '38"', waist: '32"', hip: '42"' },
  { size: "XL", bust: '40"', waist: '34"', hip: '44"' },
  { size: "XXL", bust: '42"', waist: '36"', hip: '46"' },
];

export const POLICIES = {
  shipping: {
    title: "Shipping Policy",
    subtitle: "Made-to-order dispatch & delivery across India",
    sections: [
      {
        heading: "Standard & Free Shipping",
        body: [
          "We offer free standard shipping on orders above ₹1,499 across India.",
          "Because every Suhi garment is handcrafted and made to order in small batches in Jaipur, orders are typically delivered within 7 to 12 business days from purchase.",
        ],
      },
      {
        heading: "Express Shipping",
        body: [
          "Need it sooner? Message us on WhatsApp at +91 9251244670 with your order details or select Express Shipping at checkout.",
          "Express shipping takes 1 to 3 business days after dispatch (dispatch takes 24 to 48 hours).",
        ],
      },
      {
        heading: "Cash on Delivery & Address Accuracy",
        body: [
          "Cash on Delivery (COD) and partial COD are available depending on your shipping pin-code.",
          "Please ensure your shipping address and phone number are complete and accurate. If a delivery attempt fails due to incorrect/incomplete address details or the customer being unreachable, a ₹150 re-shipping fee applies for the second attempt.",
        ],
      },
    ],
  },
  returns: {
    title: "Return, Exchange & Store Credit Policy",
    subtitle: "Thoughtful small-batch return & size exchange process",
    sections: [
      {
        heading: "Made-to-Order Philosophy",
        body: [
          "At Suhi, every piece is made-to-order or produced in small batches. Because of this, we handle returns differently from mass-market fashion brands.",
        ],
      },
      {
        heading: "How to Raise a Return or Exchange",
        body: [
          "WhatsApp us at +91 92512 44670 within 3 days of delivery with your Order ID and item(s), and let us know whether you want a return (store credit) or size exchange.",
          "We will share our Jaipur warehouse address. Self-ship the item within 5 days of delivery (customer bears return shipping cost). Late shipments won't qualify.",
          "In case of a damaged product, please share a full unboxing video from the original sealed package.",
        ],
      },
      {
        heading: "Size Exchanges",
        body: [
          "If the wrong size was ordered, message us on WhatsApp (+91 9251244670) to initiate an exchange. A ₹100 re-delivery fee applies for shipping the replacement item, and the original item must be self-shipped.",
        ],
      },
      {
        heading: "Store Credit Only (No Cash Refunds)",
        body: [
          "Approved returns are issued as store credit (not cash or refund to original payment method), emailed once the item passes quality check.",
          "Store credit is valid for 2 months from date of issue, usable across any product on shopsuhi.com, and is non-transferable. If your original order had free shipping, ₹100 is deducted from store credit as a shipping charge.",
        ],
      },
      {
        heading: "Quality Check Guidelines",
        body: [
          "Items must be unused, unwashed, with tags attached and original packaging intact, and completely free of stains, odours, makeup marks, or alterations. Rejected items are returned to the customer with a ₹100 re-delivery fee.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "How Shopsuhi collects, uses, and protects your information",
    sections: [
      {
        heading: "Personal Information We Collect",
        body: [
          "When you visit, browse, or place an order with Shopsuhi, we collect information you provide directly, including your name, billing and shipping address, payment confirmation details, email address, and phone number.",
          "We also collect limited technical information such as browser type and session activity to keep your shopping bag working cleanly.",
        ],
      },
      {
        heading: "How We Use Your Information",
        body: [
          "Your details are used solely to fulfill made-to-order garments, coordinate custom-length sizing requests over WhatsApp or email, process deliveries, handle exchanges or store credit, and send drop updates if you opt in.",
        ],
      },
      {
        heading: "Data Protection & Contact",
        body: [
          "We never sell your personal information to third parties. For privacy inquiries or data deletion requests, reach out to contact@shopsuhi.com during studio hours (Mon to Sat, 10:30 AM to 5:30 PM IST).",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "Agreement governing use of Shopsuhi services",
    sections: [
      {
        heading: "Use of Services",
        body: [
          "These Terms constitute a binding agreement between TEAM SUHI (Shopsuhi) and you regarding your use of our website, garments, and custom-tailoring services.",
          "By accessing our website or placing an order, you agree to provide accurate and complete contact and delivery details.",
        ],
      },
      {
        heading: "Handmade Craft & Customizations",
        body: [
          "Many Suhi textiles feature manual hand-dyeing, Kantha stitching, and Bagru hand block printing. Subtle variations in motif placement or dye tone are inherent marks of authentic artisan craft.",
          "Custom length tailoring is offered at zero additional cost exclusively on prepaid orders when requested with your Order ID via WhatsApp (+91 9251244670).",
        ],
      },
      {
        heading: "Governing Law & Jurisdiction",
        body: [
          "These Terms of Service shall be governed by and construed in accordance with the laws of India. All disputes arising under or relating to these Terms shall be subject to the exclusive jurisdiction of the courts located in Jaipur, Rajasthan, India.",
        ],
      },
    ],
  },
};
