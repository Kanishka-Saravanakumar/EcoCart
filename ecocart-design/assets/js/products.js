/* ==========================================================================
   EcoCart — Sustainable Product Catalog (Demo Data in INR)
   Replace or feed this data from WooCommerce REST API during integration.
   ========================================================================== */

window.ECOCART_CATEGORIES = [
  {
    id: 'kitchen',
    name: 'Kitchen',
    description: 'Plastic-free food storage, reusable wraps, and everyday steel essentials built for lasting kitchens.',
    image: 'assets/images/prod-beeswax-wraps.jpg'
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    description: 'Biodegradable bamboo oral care and zero-waste bathroom staples free from harsh synthetic fillers.',
    image: 'assets/images/prod-bamboo-brushes.jpg'
  },
  {
    id: 'home-living',
    name: 'Home & Living',
    description: 'Calm matte ceramics, natural soap dishes, and timeless organisers crafted for low-waste spaces.',
    image: 'assets/images/prod-ceramic-dishes.jpg'
  },
  {
    id: 'on-the-go',
    name: 'On The Go',
    description: 'Carry-everywhere market totes, stainless lunchboxes, and pure copper hydration vessels.',
    image: 'assets/images/prod-jute-tote.jpg'
  },
  {
    id: 'bath-soap',
    name: 'Bath & Soap',
    description: 'Cold-processed botanical soap bars and solid hair care wrapped solely in kraft paper and twine.',
    image: 'assets/images/prod-soap-bar.jpg'
  },
  {
    id: 'gifts',
    name: 'Starter Kits & Gifts',
    description: 'Curated plastic-free bundles ready for housewarmings, festivals, and mindful beginners.',
    image: 'assets/images/prod-starter-kit.jpg'
  }
];

window.ECOCART_PRODUCTS = [
  {
    id: 'bamboo-toothbrush-set',
    slug: 'bamboo-toothbrush-set',
    name: 'Bamboo Toothbrush Set (Pack of 4)',
    category: 'personal-care',
    categoryLabel: 'Personal Care',
    price: 299,
    comparePrice: 399,
    rating: 4.8,
    reviewCount: 124,
    badges: ['Plastic-Free', 'Best Seller'],
    tags: ['bestseller', 'featured', 'personal-care'],
    image: 'assets/images/prod-bamboo-brushes.jpg',
    gallery: [
      'assets/images/prod-bamboo-brushes.jpg',
      'assets/images/prod-bamboo-tumbler.jpg',
      'assets/images/hero-main.jpg'
    ],
    variants: ['Charcoal + Natural Mix', 'Soft Natural Only', 'Charcoal Only'],
    shortDesc: 'Smooth Moso bamboo handles paired with BPA-free soft bristles for gentle daily brushing without plastic landfill waste.',
    description: 'Thoughtfully shaped for an effortless grip, each toothbrush is crafted from sustainably harvested, naturally moisture-resistant bamboo. Simply pull out the bristles with pliers after 3 months of use and compost the handle in soil or household compost.',
    materials: [
      '100% sustainably harvested Moso bamboo handle',
      'BPA-free soft nylon-6 tapered bristles (two charcoal-infused, two natural)',
      'Zero plastic coatings, glues, or varnishes',
      'Ships in an unbleached recycled kraft sleeve'
    ],
    care: 'Rinse thoroughly after brushing and store upright in a ventilated tumbler so the handle dries naturally between uses.',
    stock: 42
  },
  {
    id: 'beeswax-food-wraps',
    slug: 'beeswax-food-wraps',
    name: 'Organic Cotton Beeswax Wraps (Set of 3)',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    price: 549,
    comparePrice: 699,
    rating: 4.9,
    reviewCount: 89,
    badges: ['Reusable', 'Best Seller'],
    tags: ['bestseller', 'featured', 'kitchen'],
    image: 'assets/images/prod-beeswax-wraps.jpg',
    gallery: [
      'assets/images/prod-beeswax-wraps.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/prod-steel-lunchbox.jpg'
    ],
    variants: ['Botanical Trio (S/M/L)', 'Family Set (M/L/XL)'],
    shortDesc: 'Washable, breathable cotton wraps infused with pure beeswax, jojoba oil, and pine resin to replace cling film.',
    description: 'Use the warmth of your hands to mould these wraps cleanly over bowls, cut fruit, rotis, herbs, or sourdough loaves. Each set includes Small (20×20 cm), Medium (26×26 cm), and Large (33×33 cm) botanical-print sheets that last up to a year with gentle care.',
    materials: [
      'GOTS-certified organic unbleached cotton fabric',
      'Filtered ethical beeswax sourced from Indian apiaries',
      'Cold-pressed jojoba oil and natural tree resin',
      'Printed with low-impact water-based botanical inks'
    ],
    care: 'Hand wash in cool water with mild soap and air dry. Keep away from microwaves, dishwashers, and hot foods.',
    stock: 28
  },
  {
    id: 'jute-canvas-market-tote',
    slug: 'jute-canvas-market-tote',
    name: 'Organic Cotton & Jute Market Tote',
    category: 'on-the-go',
    categoryLabel: 'On The Go',
    price: 649,
    comparePrice: 799,
    rating: 4.7,
    reviewCount: 73,
    badges: ['Fair Craft', 'New'],
    tags: ['new', 'featured', 'on-the-go'],
    image: 'assets/images/prod-jute-tote.jpg',
    gallery: [
      'assets/images/prod-jute-tote.jpg',
      'assets/images/prod-linen-tote.jpg',
      'assets/images/prod-produce-bags.jpg'
    ],
    variants: ['Olive Strap', 'Forest Strap'],
    shortDesc: 'Heavy-duty everyday carry tote combining a structured natural jute base with soft organic cotton canvas.',
    description: 'Designed to stand upright while packing groceries, farmers market produce, or work essentials. Double-stitched olive cotton webbing handles distribute weight comfortably for loads up to 12 kg.',
    materials: [
      '320 GSM unbleached organic cotton canvas upper',
      'Woven biodegradable golden jute gusseted base',
      'Reinforced box-stitched cotton webbing straps',
      'Zero synthetic lining or plastic stiffeners'
    ],
    care: 'Spot clean with a damp cloth and mild detergent. Air dry flat in shade to preserve structure.',
    stock: 35
  },
  {
    id: 'stainless-steel-lunchbox',
    slug: 'stainless-steel-lunchbox',
    name: 'Leak-Resistant Steel Bento Lunchbox',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    price: 899,
    comparePrice: 1099,
    rating: 4.8,
    reviewCount: 112,
    badges: ['Plastic-Free', 'Best Seller'],
    tags: ['bestseller', 'featured', 'kitchen', 'on-the-go'],
    image: 'assets/images/prod-steel-lunchbox.jpg',
    gallery: [
      'assets/images/prod-steel-lunchbox.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/prod-beeswax-wraps.jpg'
    ],
    variants: ['800 ml Single Tier', '1100 ml Deep Box'],
    shortDesc: 'Food-grade 304 brushed stainless steel lunchbox with secure side latches and a removable inner divider.',
    description: 'A lifetime alternative to stained plastic takeaway containers. Lightweight yet durable, this tiffin resists odours, cleans effortlessly, and fits neatly into work backpacks or school bags.',
    materials: [
      '304 (18/8) food-grade brushed stainless steel',
      'Plastic-free locking side clips',
      'Removable food-grade silicone seal ring for easy washing'
    ],
    care: 'Dishwasher safe on the top rack. Remove the silicone ring occasionally to rinse and dry completely.',
    stock: 21
  },
  {
    id: 'hammered-copper-bottle',
    slug: 'hammered-copper-bottle',
    name: 'Hand-Hammered Pure Copper Bottle (750 ml)',
    category: 'on-the-go',
    categoryLabel: 'On The Go',
    price: 1199,
    comparePrice: 1499,
    rating: 4.9,
    reviewCount: 64,
    badges: ['Artisan Made', 'Featured'],
    tags: ['featured', 'bestseller', 'on-the-go'],
    image: 'assets/images/prod-copper-bottle.jpg',
    gallery: [
      'assets/images/prod-copper-bottle.jpg',
      'assets/images/prod-starter-kit.jpg',
      'assets/images/promo-banner.jpg'
    ],
    variants: ['750 ml Hammered', '1000 ml Hammered'],
    shortDesc: 'Traditionally shaped pure copper water vessel with a precision-threaded leakproof cap for plastic-free hydration.',
    description: 'Crafted by skilled metalsmiths using time-honoured hammering techniques, this single-wall bottle keeps room-temperature water fresh and replaces hundreds of disposable plastic bottles every year.',
    materials: [
      '99.9% pure food-safe uncoated copper body',
      'Interior left unlacquered for traditional use',
      'Threaded cap with replaceable food-grade ring'
    ],
    care: 'Hand wash inside with lemon juice and a pinch of salt to restore natural sheen. Not suited for hot beverages or dishwashers.',
    stock: 18
  },
  {
    id: 'zero-waste-starter-kit',
    slug: 'zero-waste-starter-kit',
    name: 'The Complete Zero-Waste Starter Kit',
    category: 'gifts',
    categoryLabel: 'Starter Kits & Gifts',
    price: 1699,
    comparePrice: 2049,
    rating: 5.0,
    reviewCount: 47,
    badges: ['Save ₹350', 'Bundle'],
    tags: ['featured', 'bestseller', 'gifts'],
    image: 'assets/images/prod-starter-kit.jpg',
    gallery: [
      'assets/images/prod-starter-kit.jpg',
      'assets/images/promo-banner.jpg',
      'assets/images/prod-copper-bottle.jpg',
      'assets/images/prod-soap-bar.jpg'
    ],
    variants: ['Classic Essentials Box', 'Gift-Wrapped Edition'],
    shortDesc: 'Five everyday plastic-free essentials thoughtfully packed in a reusable kraft box: copper bottle, bamboo brush, herbal bar, beeswax wraps, and cotton mesh bag.',
    description: 'Everything needed to begin a simpler, lower-waste daily routine—whether for your own home or as a meaningful sustainable gift. Curated and packed without tape, bubble wrap, or printed fillers.',
    materials: [
      '1× Hammered pure copper bottle (750 ml)',
      '1× Biodegradable Moso bamboo toothbrush',
      '1× Cold-processed herbal shampoo & body bar (100 g)',
      '1× Set of botanical beeswax food wraps',
      '1× Reusable organic cotton mesh produce bag'
    ],
    care: 'Includes a recycled care card explaining simple upkeep for every item inside.',
    stock: 15
  },
  {
    id: 'olive-herbal-soap-bar',
    slug: 'olive-herbal-soap-bar',
    name: 'Cold-Processed Olive & Oat Soap Bar',
    category: 'bath-soap',
    categoryLabel: 'Bath & Soap',
    price: 349,
    comparePrice: 420,
    rating: 4.8,
    reviewCount: 95,
    badges: ['Small Batch', 'New'],
    tags: ['new', 'featured', 'bath-soap'],
    image: 'assets/images/prod-soap-bar.jpg',
    gallery: [
      'assets/images/prod-soap-bar.jpg',
      'assets/images/prod-artisan-soap-tray.jpg',
      'assets/images/about-story.jpg'
    ],
    variants: ['Single Bar (110 g)', 'Value Trio (3 × 110 g)'],
    shortDesc: 'Gentle palm-oil-free cleansing bar formulated with cold-pressed olive oil, colloidal oats, and subtle eucalyptus notes.',
    description: 'Hand-poured and cured for four weeks to create a long-lasting bar with a creamy, skin-softening lather. Tied cleanly with natural jute twine—zero shrink wrap or plastic bottles.',
    materials: [
      'Saponified olive oil, coconut oil & raw shea butter',
      'Finely milled soothing colloidal oats & crushed rosemary',
      'Steam-distilled eucalyptus essential oil',
      'Free from SLS, parabens, palm oil & synthetic fragrance'
    ],
    care: 'Rest on a draining ceramic dish between uses so the bar dries firm and lasts longer.',
    stock: 54
  },
  {
    id: 'ceramic-soap-dispenser-duo',
    slug: 'ceramic-soap-dispenser-duo',
    name: 'Stoneware Refill Dispenser & Bamboo Cup',
    category: 'home-living',
    categoryLabel: 'Home & Living',
    price: 799,
    comparePrice: 950,
    rating: 4.7,
    reviewCount: 41,
    badges: ['Refill Ready'],
    tags: ['featured', 'home-living', 'personal-care'],
    image: 'assets/images/prod-ceramic-dispenser.jpg',
    gallery: [
      'assets/images/prod-ceramic-dispenser.jpg',
      'assets/images/prod-bamboo-tumbler.jpg',
      'assets/images/hero-main.jpg'
    ],
    variants: ['Warm Cream + Bamboo', 'Matte Stoneware Bottle Only'],
    shortDesc: 'Minimalist speckled ceramic refill pump paired with a turned bamboo tumbler to elevate sink-side routines.',
    description: 'Built to buy once and refill indefinitely with liquid hand wash, dish soap, or lotion concentrates. Neutral earthy tones blend seamlessly into calm kitchens and bathrooms.',
    materials: [
      'High-fired matte speckled stoneware dispenser (300 ml)',
      'Brushed corrosion-resistant pump collar',
      'Natural sealed Moso bamboo countertop tumbler'
    ],
    care: 'Rinse pump with warm water every refill cycle. Wipe ceramic exterior with a soft cloth.',
    stock: 19
  },
  {
    id: 'cotton-mesh-produce-bags',
    slug: 'cotton-mesh-produce-bags',
    name: 'Organic Cotton Mesh Produce Bags (Set of 4)',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    price: 449,
    comparePrice: 549,
    rating: 4.8,
    reviewCount: 103,
    badges: ['Zero Waste'],
    tags: ['kitchen', 'on-the-go'],
    image: 'assets/images/prod-produce-bags.jpg',
    gallery: [
      'assets/images/prod-produce-bags.jpg',
      'assets/images/prod-jute-tote.jpg',
      'assets/images/promo-banner.jpg'
    ],
    variants: ['Assorted (1S / 2M / 1L)', 'Large Market Pack (4L)'],
    shortDesc: 'Breathable drawstring cotton bags that replace single-use vegetable pouches at the market and in your fridge.',
    description: 'Open-weave unbleached cotton lets leafy greens, citrus, onions, and mushrooms breathe naturally so produce stays fresher longer. Feather-light tare weight makes checkout effortless.',
    materials: [
      '100% unbleached organic cotton mesh weave',
      'Natural cotton cord drawstring closure',
      'Double-stitched French seams for durability'
    ],
    care: 'Machine wash cold in a gentle cycle and line dry. Expect minor natural shrinkage on the first wash.',
    stock: 60
  },
  {
    id: 'olive-linen-everyday-tote',
    slug: 'olive-linen-everyday-tote',
    name: 'Washed Olive Linen Foldaway Tote',
    category: 'on-the-go',
    categoryLabel: 'On The Go',
    price: 499,
    comparePrice: 620,
    rating: 4.6,
    reviewCount: 38,
    badges: ['New'],
    tags: ['new', 'on-the-go'],
    image: 'assets/images/prod-linen-tote.jpg',
    gallery: [
      'assets/images/prod-linen-tote.jpg',
      'assets/images/prod-jute-tote.jpg',
      'assets/images/hero-main.jpg'
    ],
    variants: ['Olive Moss', 'Natural Flax'],
    shortDesc: 'Feather-light stonewashed linen shopper that folds flat into a handbag or coat pocket for spontaneous errands.',
    description: 'Tailored with generous shoulder straps and soft pre-washed linen that grows more supple with every wash. Ideal for books, bakery stops, or light grocery runs.',
    materials: [
      '100% European-style flax linen, garment washed',
      'Eco-friendly olive botanical dye',
      'Biodegradable cotton thread stitching'
    ],
    care: 'Machine wash cool with similar colours and hang dry for a relaxed natural drape.',
    stock: 29
  },
  {
    id: 'forest-ceramic-soap-dishes',
    slug: 'forest-ceramic-soap-dishes',
    name: 'Forest Glaze Ceramic Soap & Trinket Dishes',
    category: 'home-living',
    categoryLabel: 'Home & Living',
    price: 599,
    comparePrice: 749,
    rating: 4.9,
    reviewCount: 52,
    badges: ['Hand-Glazed', 'New'],
    tags: ['new', 'home-living', 'bath-soap'],
    image: 'assets/images/prod-ceramic-dishes.jpg',
    gallery: [
      'assets/images/prod-ceramic-dishes.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/prod-soap-bar.jpg'
    ],
    variants: ['Set of 2 (Rect + Round)', 'Single Rectangular Dish'],
    shortDesc: 'Satin forest-green glazed stoneware trays crafted to hold solid soap bars, rings, or kitchen sponges neatly.',
    description: 'Wheel-thrown and hand-dipped in our signature deep forest glaze, each subtle variation celebrates authentic small-studio pottery.',
    materials: [
      'Lead-free satin forest-green glazed stoneware',
      'Slightly raised lip to contain water drips',
      'Smooth sanded unglazed foot ring'
    ],
    care: 'Dishwasher safe or hand wash easily with warm soapy water.',
    stock: 24
  },
  {
    id: 'artisan-kraft-soap-gift-box',
    slug: 'artisan-kraft-soap-gift-box',
    name: 'Handcrafted Botanical Soap Gift Set',
    category: 'gifts',
    categoryLabel: 'Starter Kits & Gifts',
    price: 749,
    comparePrice: 899,
    rating: 4.8,
    reviewCount: 33,
    badges: ['Gift Ready'],
    tags: ['gifts', 'bath-soap'],
    image: 'assets/images/prod-gift-wrap-set.jpg',
    gallery: [
      'assets/images/prod-gift-wrap-set.jpg',
      'assets/images/prod-artisan-soap-tray.jpg',
      'assets/images/about-story.jpg'
    ],
    variants: ['Set of 3 Wrapped Bars', 'Set of 5 Host Box'],
    shortDesc: 'Small-batch herbal olive soap bars individually hand-wrapped in unbleached kraft paper and tied with jute twine.',
    description: 'A calm, plastic-free gesture for birthdays, Diwali gifting, or welcoming guests. Includes Olive & Oat, Rosemary Clay, and Lemongrass Mint formulations.',
    materials: [
      'Cold-processed botanical oil soap bars',
      'Unbleached recycled kraft paper wrapping',
      'Biodegradable natural jute twine tie'
    ],
    care: 'Store unopened bars in a cool, dry linen drawer; their scent matures beautifully over time.',
    stock: 27
  }
];

/* Clearly labelled demonstration testimonials for layout preview */
window.ECOCART_TESTIMONIALS = [
  {
    name: 'Ananya Sharma',
    city: 'Bengaluru (Sample Review)',
    initials: 'AS',
    rating: 5,
    quote: 'The beeswax wraps and steel bento completely replaced plastic cling film in our kitchen. The packaging arrived plastic-free with zero fuss.'
  },
  {
    name: 'Rohan Mehta',
    city: 'Pune (Sample Review)',
    initials: 'RM',
    rating: 5,
    quote: 'I started with the Zero-Waste Starter Kit and ended up ordering two more for family gifts. Everything feels genuinely built to last.'
  },
  {
    name: 'Meera Nair',
    city: 'Kochi (Sample Review)',
    initials: 'MN',
    rating: 5,
    quote: 'Calm design, thoughtful quality, and everyday swaps that actually look lovely on our countertop. The stoneware dishes are a favourite.'
  }
];

window.ECOCART_PROMOS = {
  GREEN10: { type: 'percent', value: 10, minSubtotal: 0, label: '10% off (Demo Coupon)' },
  ECO100: { type: 'flat', value: 100, minSubtotal: 799, label: '₹100 off orders ₹799+ (Demo)' }
};
