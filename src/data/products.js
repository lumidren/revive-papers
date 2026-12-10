export const PRODUCTS = [
  // ==========================================
  // 1. RETAIL / INDIVIDUAL CLIENTS (STATIONERY, NOTEBOOKS, ENVELOPES)
  // ==========================================
  {
    id: 'calligraphy-fa-innaka',
    target: 'individual',
    name: 'Framed Calligraphy — فإنك بأعيننا',
    nameAr: 'لوحة خط عربي «فإنك بأعيننا»',
    category: 'art',
    categoryName: 'Calligraphy Art',
    categoryNameAr: 'لوحات خط عربي',
    price: 600.00,
    currency: 'EGP',
    minOrder: 1,
    fiber: 'Rice Straw Paper',
    fiberAr: 'ورق قش الأرز',
    image: 'images/products/calligraphy-fa-innaka-{w}.webp',
    description: 'Hand-written Arabic calligraphy by an Egyptian woman calligrapher, on our handmade rice straw paper, in a wooden frame.',
    descriptionAr: 'خط عربي مكتوب باليد بريشة خطاطة مصرية على ورق قش الأرز المصنوع يدوياً، في إطار خشبي.',
    badge: 'Hand-Lettered',
    badgeAr: 'مكتوبة باليد',
    features: ['Handwritten', 'Wooden Frame'],
    featuresAr: ['مكتوبة باليد', 'إطار خشبي']
  },
  {
    id: 'banana-fiber-journal',
    target: 'individual',
    name: 'Hand-Bound Banana Fiber Journal',
    nameAr: 'دفتر يوميات مجلد يدوياً بألياف الموز',
    category: 'notebooks',
    categoryName: 'Notebooks & Journals',
    categoryNameAr: 'دفاتر ويوميات',
    price: 290.00,
    currency: 'EGP',
    minOrder: 1,
    dimensions: 'A5 (15 × 21 cm) • 120 Pages',
    dimensionsAr: 'مقاس A5 (١٥ × ٢١ سم) • ١٢٠ صفحة',
    fiber: 'Banana Trunk Silk Paper + Recycled Board',
    fiberAr: 'ورق حريري من جذوع الموز + كرتون مقوى',
    gsm: '120 GSM Inner / 400 GSM Cover',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    description: 'Hand-bound with Coptic stitching and linen thread. Unbleached, acid-free pages made in South Sinai.',
    descriptionAr: 'مجلد يدوياً بالخياطة القبطية وخيط الكتان. صفحات غير مبيضة وخالية من الأحماض، مصنوعة في جنوب سيناء.',
    badge: 'Artisan Crafted',
    badgeAr: 'صناعة يدوية',
    features: ['100% Tree-Free', 'Coptic Linen Stitching', 'Lays Completely Flat']
  },
  {
    id: 'deckle-edge-envelopes',
    target: 'individual',
    name: 'Deckle-Edge Envelopes & Letter Set',
    nameAr: 'أظرف وأوراق مراسلة بحواف طبيعية (٥ أظرف + ١٠ أوراق)',
    category: 'envelopes',
    categoryName: 'Envelopes & Letters',
    categoryNameAr: 'أظرف ومراسلات',
    price: 95.00,
    currency: 'EGP',
    minOrder: 1,
    dimensions: 'Envelopes: C6 (11.4 × 16.2 cm) • Sheets: A5',
    dimensionsAr: 'الأظرف: C6 (١١.٤ × ١٦.٢ سم) • الأوراق: A5',
    fiber: 'Upcycled Rice Straw & Egyptian Cotton Pulp',
    fiberAr: 'قش أرز معالج + لب قطن مصري معاد تدويره',
    gsm: '180 GSM Envelopes / 120 GSM Sheets',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    description: '5 watermarked envelopes and 10 matching writing sheets, all with natural deckle edges.',
    descriptionAr: '٥ أظرف بعلامة مائية و١٠ أوراق مراسلة متطابقة، كلها بحواف طبيعية غير مقصوصة.',
    badge: 'Deckle Edge',
    badgeAr: 'حواف ريفية طبيعية',
    features: ['Feathery Deckle Edges', 'Fountain Pen Friendly', 'Set of 5 Envelopes + 10 Sheets']
  },
  {
    id: 'plantable-greeting-cards',
    target: 'individual',
    name: 'Plantable Wildflower Greeting Cards (Pack of 4)',
    nameAr: 'كروت تهنئة قابلة للزراعة ببذور الزهور (مجموعة ٤ كروت + أظرف)',
    category: 'cards',
    categoryName: 'Greeting Cards',
    categoryNameAr: 'كروت تهنئة',
    price: 120.00,
    currency: 'EGP',
    minOrder: 1,
    dimensions: 'A6 Folded (10.5 × 14.8 cm)',
    dimensionsAr: 'مقاس A6 مطوي (١٠.٥ × ١٤.٨ سم)',
    fiber: 'Recycled Cotton Rag + Chamomile & Basil Seeds',
    fiberAr: 'ألياف قطنية عضوية + بذور بابونج وريحان بري',
    gsm: '280 GSM Heavy Seed Paper',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    description: '4 blank cards with seeds in the paper. After reading, plant the card in shallow soil and it grows herbs.',
    descriptionAr: '٤ كروت فارغة بها بذور داخل الورق. بعد القراءة يُزرع الكارت في طبقة تربة خفيفة فتنبت أعشاب.',
    badge: '100% Plantable',
    badgeAr: 'ينبت زهورا وأعشاباً',
    features: ['Embedded Live Seeds', 'Includes Kraft Envelopes', 'Biodegradable in 6 Weeks']
  },
  {
    id: 'sinai-pocket-sketchbook',
    target: 'individual',
    name: 'Sinai Banana Fiber Pocket Sketchbook',
    nameAr: 'سكتش بوك للجيب من ألياف شجر الموز (مقاس A6)',
    category: 'notebooks',
    categoryName: 'Notebooks & Journals',
    categoryNameAr: 'دفاتر ويوميات',
    price: 165.00,
    currency: 'EGP',
    minOrder: 1,
    dimensions: 'A6 (10.5 × 15 cm) • 80 Heavy Pages',
    dimensionsAr: 'مقاس A6 (١٠.٥ × ١٥ سم) • ٨٠ صفحة ثقيلة',
    fiber: 'Unbleached Reclaimed Banana Stem Pulp',
    fiberAr: 'لب جذوع شجر الموز غير المعالج كيميائياً',
    gsm: '160 GSM Textured Blank Art Paper',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
    description: 'Pocket sketchbook with heavy textured pages. Takes ink, charcoal, pencil and light gouache without bleeding.',
    descriptionAr: 'سكتش بوك للجيب بصفحات ثقيلة ذات ملمس. يتحمل الحبر والفحم والرصاص والجواش الخفيف دون تسريب.',
    badge: 'Art Series',
    badgeAr: 'للرسم والتدوين',
    features: ['Pocket-Sized & Durable', 'No Ink Bleed', 'Elastic Fabric Band Closure']
  },
  {
    id: 'botanical-bookmarks-tassel',
    target: 'individual',
    name: 'Pressed Flower Bookmarks (Set of 3)',
    nameAr: 'فواصل كتب مطعمة بزهور وأوراق طبيعية (طقم ٣ فواصل بشراشيب)',
    category: 'stationery',
    categoryName: 'Stationery & Gifts',
    categoryNameAr: 'قرطاسية وهدايا',
    price: 65.00,
    currency: 'EGP',
    minOrder: 1,
    dimensions: '5 × 18 cm (Set of 3)',
    dimensionsAr: '٥ × ١٨ سم (طقم ٣ فواصل)',
    fiber: 'Sugarcane Bagasse & Natural Dried Egyptian Flora',
    fiberAr: 'مصاص قصب السكر وزهور طبيعية مجففة',
    gsm: '350 GSM Sturdy Board',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
    description: 'Pressed bougainvillea petals and olive leaves, finished with raw linen tassels.',
    descriptionAr: 'بتلات جهنمية وأوراق زيتون مجففة، بشراشيب من الكتان الخام.',
    badge: 'Book Lovers',
    badgeAr: 'لهواة القراءة',
    features: ['Real Dried Petals', 'Linen Tassels', 'Hand-Numbered Art']
  },
  {
    id: 'artisan-keepsake-box',
    target: 'individual',
    name: 'Handmade Keepsake Box',
    nameAr: 'علبة هدايا ومقتنيات يدوية',
    category: 'gifts',
    categoryName: 'Stationery & Gifts',
    categoryNameAr: 'قرطاسية وهدايا',
    price: 110.00,
    currency: 'EGP',
    minOrder: 1,
    dimensions: '14 × 14 × 6 cm',
    dimensionsAr: '١٤ × ١٤ × ٦ سم',
    fiber: 'Agricultural Fiber Pulp Rigid Core + Banana Lining',
    fiberAr: 'كرتون مقوى من المخلفات + بطانة من ألياف الموز',
    gsm: '600 GSM Solid Structure',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    description: 'Rigid box with a fibrous finish and a snug lid. For jewelry, watches, letters and small gifts.',
    descriptionAr: 'علبة متينة بملمس ليفي وغطاء محكم. للمجوهرات والساعات والرسائل والهدايا الصغيرة.',
    badge: 'Gift Ready',
    badgeAr: 'جاهزة للهدايا',
    features: ['Friction-Fit Lid', 'Textured Fiber Finish', 'Zero Plastic / Zero Glue Smell']
  },

  // ==========================================
  // 2. ENTERPRISE & BRAND PACKAGING (COMMERCIAL B2B BATCHES)
  // ==========================================
  {
    id: 'hotel-custom-bundle',
    target: 'enterprise',
    name: 'Custom Hotel Paper Bundle',
    nameAr: 'باقة ورق مخصصة للفنادق',
    category: 'hospitality',
    categoryName: 'Hotels & Hospitality',
    categoryNameAr: 'فنادق وضيافة',
    price: null,
    currency: 'EGP',
    fiber: "Made from the hotel's own waste",
    fiberAr: 'من مخلفات الفندق نفسه',
    image: 'images/products/hotel-bundle-{w}.webp',
    gallery: [
      'images/products/hotel-bundle-2-{w}.webp',
      'images/products/hotel-bundle-3-{w}.webp'
    ],
    description: "We turn a hotel's own waste into the paper it already uses: welcome cards, door hangers, tags, menus, notebooks and envelopes, all in its branding.",
    descriptionAr: 'نحوّل مخلفات الفندق إلى الورق الذي يستخدمه بالفعل: كروت ترحيب، علّاقات أبواب، تاجات، منيوهات، نوت بوك وأظرف، كلها بهوية الفندق.',
    badge: 'Made to Order',
    badgeAr: 'حسب الطلب',
    features: ['Your Waste, Your Paper', 'Full Branding'],
    featuresAr: ['من مخلفاتك', 'بهويتك كاملة']
  },
  {
    id: 'wildflower-seed-business-cards',
    target: 'enterprise',
    name: 'Seed Business Cards',
    nameAr: 'كروت أعمال بالبذور',
    category: 'cards',
    categoryName: 'Stationery & Gifts',
    categoryNameAr: 'قرطاسية وهدايا',
    price: 6.50,
    currency: 'EGP',
    minOrder: 200,
    dimensions: '9 × 5 cm',
    dimensionsAr: '٩ × ٥ سم',
    fiber: 'Handmade Seed Paper',
    fiberAr: 'ورق يدوي مطعّم بالبذور',
    image: 'images/products/seed-business-cards-{w}.webp',
    gallery: [
      'images/products/seed-business-cards-2-{w}.webp',
      'images/products/seed-business-cards-3-{w}.webp'
    ],
    description: 'Business cards on handmade paper with seeds inside, printed with your logo. Plant them after use and they grow.',
    descriptionAr: 'كروت أعمال على ورق يدوي فيه بذور، مطبوعة بشعارك. تُزرع بعد الاستخدام وتنبت.',
    badge: 'Plantable',
    badgeAr: 'قابلة للزراعة',
    features: ['Seeds Inside', 'Your Logo Printed'],
    featuresAr: ['بذور داخل الورق', 'مطبوعة بشعارك']
  },
  {
    id: 'rice-straw-tote-bag',
    target: 'enterprise',
    name: 'Rice Straw Shopping Bag',
    nameAr: 'أكياس تسوق من قش الأرز',
    category: 'bags',
    categoryName: 'Packaging & Bags',
    categoryNameAr: 'تغليف وحقائب',
    price: 38.00,
    currency: 'EGP',
    minOrder: 250,
    dimensions: '26 × 34 × 10 cm (Custom sizes available)',
    dimensionsAr: '٢٦ × ٣٤ × ١٠ سم (متاح تفصيل مقاسات خاصة)',
    fiber: '100% Upcycled Nile Delta Rice Straw',
    fiberAr: '١٠٠٪ قش أرز معاد تدويره من دلتا النيل',
    gsm: '280 GSM Heavy Duty',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy shopping bag made from rice straw that would otherwise be burned in the fields, with twisted cotton handles.',
    descriptionAr: 'كيس تسوق ثقيل من قش الأرز الذي كان سيُحرق في الحقول، بمقابض قطنية مجدولة.',
    badge: 'Enterprise Best Seller',
    badgeAr: 'الأكثر طلباً للشركات',
    features: ['Custom Logo Screen-Print / Foil', 'Twisted Cotton Cord Handles', 'Holds up to 6 kg']
  },
  {
    id: 'banana-fiber-luxury-box',
    target: 'enterprise',
    name: 'Banana Fiber Magnetic Gift Box',
    nameAr: 'علب هدايا بإغلاق مغناطيسي من ألياف الموز',
    category: 'boxes',
    categoryName: 'Packaging & Bags',
    categoryNameAr: 'تغليف وحقائب',
    price: 65.00,
    currency: 'EGP',
    minOrder: 100,
    dimensions: '22 × 22 × 8 cm (Customizable)',
    dimensionsAr: '٢٢ × ٢٢ × ٨ سم (إمكانية تعديل الأبعاد)',
    fiber: 'Reclaimed Banana Stem & Sugarcane Bagasse',
    fiberAr: 'ألياف جذوع الموز ومصاص قصب السكر',
    gsm: '450 GSM Heavy Rigid Board',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    description: 'Rigid box with a magnetic closure, made from banana tree stems. Your logo can be debossed on the lid.',
    descriptionAr: 'علبة متينة بإغلاق مغناطيسي من سيقان شجر الموز. يمكن حفر شعارك على الغطاء.',
    badge: 'Luxury Eco',
    badgeAr: 'فخامة مستدامة',
    features: ['Concealed Dual Magnets', 'Custom Logo Debossing', 'Velvet or Paper Inlays']
  },
  {
    id: 'agricultural-coffee-sleeves',
    target: 'enterprise',
    name: 'Coffee Cup Sleeves',
    nameAr: 'أكمام أكواب القهوة من المخلفات الزراعية (للمقاهي والمحامص)',
    category: 'sleeves',
    categoryName: 'Packaging & Bags',
    categoryNameAr: 'تغليف وحقائب',
    price: 2.20,
    currency: 'EGP',
    minOrder: 1000,
    dimensions: 'Universal (Fits 8, 12 & 16 oz cups)',
    dimensionsAr: 'مقاس موحد للأكواب ٨، ١٢، و١٦ أونصة',
    fiber: 'Sugarcane Bagasse & Rice Straw',
    fiberAr: 'مصاص القصب وقش الأرز المعالج',
    gsm: '250 GSM Fluted',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Heat-insulating sleeves for cafés and roasteries. Unbleached, in a natural brown tone.',
    descriptionAr: 'أكمام عازلة للحرارة للمقاهي ومحامص القهوة. غير مبيضة وبلون بني طبيعي.',
    badge: 'For Cafes & Roasteries',
    badgeAr: 'للمقاهي والمحامص',
    features: ['Thermal Fluted Insulation', 'Eco-Soy Ink Custom Printing', '100% Backyard Compostable']
  },
  {
    id: 'apparel-hangtags-cord',
    target: 'enterprise',
    name: 'Apparel Hangtags with Cotton Cord',
    nameAr: 'كروت ملابس بخيط قطن خام (لبراندات الأزياء)',
    category: 'hangtags',
    categoryName: 'Packaging & Bags',
    categoryNameAr: 'تغليف وحقائب',
    price: 4.80,
    currency: 'EGP',
    minOrder: 500,
    dimensions: '5.5 × 11 cm',
    dimensionsAr: '٥.٥ × ١١ سم',
    fiber: 'Palm Fronds & Rice Straw Fibers',
    fiberAr: 'جريد النخيل وقش الأرز الطبيعي',
    gsm: '380 GSM Heavyweight Board',
    image: 'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy hangtags for clothing brands, pre-threaded with raw Egyptian cotton cord and a reinforced eyelet.',
    descriptionAr: 'كروت ملابس ثقيلة لبراندات الأزياء، مركّب بها خيط قطن مصري خام وفتحة مقوّاة.',
    badge: 'Fashion & Apparel',
    badgeAr: 'للأزياء المستدامة',
    features: ['Pre-Threaded Cotton Cord', 'Custom Shape Die-Cutting', 'Vegetable Ink Printing']
  },
  {
    id: 'eco-shipping-mailers',
    target: 'enterprise',
    name: 'Paper Mailers & Tissue Wrap',
    nameAr: 'أغلفة شحن وتغليف تجارة إلكترونية من الورق المعاد تدويره',
    category: 'mailers',
    categoryName: 'Packaging & Bags',
    categoryNameAr: 'تغليف وحقائب',
    price: 18.00,
    currency: 'EGP',
    minOrder: 500,
    dimensions: '30 × 40 cm (Self-Adhesive)',
    dimensionsAr: '٣٠ × ٤٠ سم (بشريط لصق ذاتي)',
    fiber: 'Reinforced Rice Straw Kraft & Recycled Liner',
    fiberAr: 'ورق كرافت مدعم من قش الأرز + طبقة حماية ورقية',
    gsm: '220 GSM Tear-Resistant',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
    description: 'Plastic-free mailers for online orders with a peel-and-seal strip. Recyclable with regular paper, and the flap can carry your print.',
    descriptionAr: 'أغلفة شحن بدون بلاستيك للطلبات الأونلاين بشريط لاصق للإغلاق. يُعاد تدويرها مع الورق العادي، ويمكن الطباعة على الغطاء.',
    badge: 'E-Commerce Zero Plastic',
    badgeAr: 'شحن بدون بلاستيك',
    features: ['Peel & Seal Strip', 'Tear-Resistant Construction', 'Custom Printed Brand Artwork']
  }
];

export const createWhatsAppOrderLink = (product, lang = 'en') => {
  const phone = '201202386180';
  const isArabic = lang === 'ar';
  
  if (product.target === 'individual') {
    const text = isArabic
      ? `أهلاً ريفايف، أود طلب المنتج التالي للاستخدام الشخصي / هدية:\n\n` +
        `• المنتج: ${product.nameAr}\n` +
        (product.dimensionsAr ? `• المقاس: ${product.dimensionsAr}\n` : '') +
        `• الخامة: ${product.fiberAr}${product.gsm ? ` (${product.gsm})` : ''}\n` +
        `• السعر: ${product.price} جنيه\n\n` +
        `برجاء تأكيد تكلفة التوصيل وطرق السداد المتاحة (انستاباي / فودافون كاش).`
      : `Hi Revive, I would like to order this item:\n\n` +
        `• Product: ${product.name}\n` +
        (product.dimensions ? `• Dimensions: ${product.dimensions}\n` : '') +
        `• Material: ${product.fiber}${product.gsm ? ` (${product.gsm})` : ''}\n` +
        `• Price: EGP ${product.price.toFixed(2)}\n\n` +
        `Please confirm delivery to my address and available payment methods (InstaPay / Cash).`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  // Enterprise product
  const text = isArabic
    ? `أهلاً ريفايف، أود الاستفسار وطلب عرض سعر مخصص لعلامتي التجارية للمنتج التالي:\n\n` +
      `• المنتج: ${product.nameAr}\n` +
      (product.dimensionsAr ? `• المقاس المطلوب: ${product.dimensionsAr}\n` : '') +
      `• الخامة: ${product.fiberAr}${product.gsm ? ` (${product.gsm})` : ''}\n` +
      (product.minOrder ? `• أقل كمية تصنيع: ${product.minOrder} قطعة\n` : '') +
      (product.price != null ? `• السعر التقديري للقطعة: ${product.price} جنيه\n` : '') +
      `\n` +
      `أود مناقشة نموذج الشعار وطرق الطباعة / الحفر الغائر وخصومات الكميات الكبيرة.`
    : `Hi Revive, I would like a quote for my brand:\n\n` +
      `• Product: ${product.name}\n` +
      (product.dimensions ? `• Dimensions: ${product.dimensions}\n` : '') +
      `• Material: ${product.fiber}${product.gsm ? ` (${product.gsm})` : ''}\n` +
      (product.minOrder ? `• Minimum Run: ${product.minOrder} units\n` : '') +
      (product.price != null ? `• Unit Price: EGP ${product.price.toFixed(2)}\n` : '') +
      `\n` +
      `I would like to discuss logo debossing/printing options, production lead time, and volume tiered discounts.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

export const createBundleOrderLink = (lang = 'en') => {
  const phone = '201202386180';
  const isArabic = lang === 'ar';

  const text = isArabic
    ? `أهلاً ريفايف، أود طلب باقة تغليف متكاملة / عرض سعر مخصص لعلامتي التجارية (عدة منتجات معاً مثل أكياس + كروت + علب).\n\nبرجاء التواصل لمناقشة الكميات ونموذج الشعار.`
    : `Hi Revive, I would like to request a custom multi-product packaging bundle quote for my brand (e.g. bags + cards + boxes).\n\nPlease let me know the available package pricing.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};
