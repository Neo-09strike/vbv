/**
 * VYRA - Web Application Architecture
 * Built by 15-Year Senior Software Engineer for Teenagers & College Students
 * Pure Clothing Fashion, Pincode Delivery Availability Checker & Modern White GUI
 */

// =================================================================
// 1. PRODUCT CATALOG DATABASE (Pure Clothing Fashion Only - No Accessories)
// =================================================================
const PRODUCTS = [
  {
    id: 1,
    title: 'Acid-Wash "Overdrive" Boxy Hoodie',
    category: 'hoodies',
    price: 1499,
    origPrice: 3499,
    discount: 57,
    gsm: '380 GSM Heavy Fleece',
    rating: 4.9,
    reviews: 428,
    badge: 'STEAL DEAL',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-dense 380 GSM French Terry cotton fleece. Boxy drop-shoulder cut, double-lined hood, and anti-pill fabric that never shrinks in the washer.',
    specs: ['380 GSM 100% Cotton French Terry', 'Drop shoulder oversized streetwear fit', 'Pre-shrunk double washed', 'Thermal kangaroo pocket'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 2,
    title: 'Cyber-Tokyo 280 GSM Graphic Boxy Tee',
    category: 'tees',
    price: 799,
    origPrice: 1799,
    discount: 55,
    gsm: '280 GSM Combed Cotton',
    rating: 4.8,
    reviews: 812,
    badge: 'BESTSELLER',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: 'Thick, non-see-through Indian combed cotton tee with high-definition screen print that will not crack or peel after 50+ college laundry cycles.',
    specs: ['280 GSM Heavyweight Cotton', 'High-density screenprint', 'Ribbed anti-sag collar', 'Breathable relaxed fit'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 3,
    title: 'Tactical Multi-Pocket Parachute Cargoes',
    category: 'cargoes',
    price: 1599,
    origPrice: 3199,
    discount: 50,
    gsm: 'DWR Ripstop Nylon',
    rating: 4.9,
    reviews: 310,
    badge: 'TOP QUALITY',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    description: 'Water-resistant ripstop parachute pants featuring 8 functional utility pockets, adjustable ankle bungee toggles, and reinforced knee articulation.',
    specs: ['Water-repellent ripstop weave', '8 Heavy-duty zip/flap pockets', 'Bungee ankle adjusters', 'Skate & park tested durability'],
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: 4,
    title: 'Vintage Faded Selvedge Wide-Leg Denim Jeans',
    category: 'denim',
    price: 1799,
    origPrice: 3999,
    discount: 55,
    gsm: '13.5 oz Raw Denim',
    rating: 4.9,
    reviews: 512,
    badge: 'MUST HAVE',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    description: 'Substantial 13.5 oz authentic cotton denim with authentic whiskers, relaxed 90s skater drape, and reinforced stress rivets.',
    specs: ['100% Cotton 13.5 oz denim', 'Custom antique copper rivets', 'Wide skater leg silhouette', 'Double-stitched inseams'],
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: 5,
    title: 'Retro Formula Varsity Bomber Jacket',
    category: 'jackets',
    price: 2499,
    origPrice: 5499,
    discount: 55,
    gsm: 'Wool Blend + Vegan Leather',
    rating: 5.0,
    reviews: 198,
    badge: 'LIMITED DROP',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    description: 'Quilted interior lining keeps you warm down to chilly winters. Features custom Chenille embroidery patches and premium vegan leather sleeves.',
    specs: ['Thermal quilted interior diamond quilt', 'Chenille textured patches', 'Heavy brass snap buttons', 'Custom striped ribbed cuffs'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 6,
    title: 'Minimalist "Aura" Heavy Knit Crewneck',
    category: 'hoodies',
    price: 1299,
    origPrice: 2699,
    discount: 52,
    gsm: '320 GSM Cotton Knit',
    rating: 4.7,
    reviews: 260,
    badge: 'CLEAN FIT',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80',
    description: 'The ultimate clean staple sweater. Seamless tubular body construction with zero side itch and ultra-soft brushed interior.',
    specs: ['320 GSM Heavy loopback cotton', 'No-itch tagless collar', 'Pre-washed anti-shrink guarantee', 'Reinforced neck binding'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 7,
    title: 'Distressed "No Signal" Vintage Drop-Shoulder Tee',
    category: 'tees',
    price: 849,
    origPrice: 1699,
    discount: 50,
    gsm: '260 GSM Carbon-Wash',
    rating: 4.8,
    reviews: 640,
    badge: 'VINTAGE HIT',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    description: 'Carbon mineral washed for an authentic buttery soft vintage hand-feel. Heavy collar and dropped shoulders for that ideal effortless boxy look.',
    specs: ['260 GSM single jersey cotton', 'Enzyme washed for butter softness', 'Thick 1-inch neck ribbing', 'Drop shoulder profile'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 8,
    title: 'Heavyweight Buffalo Plaid Oversized Flannel Shirt',
    category: 'jackets',
    price: 1399,
    origPrice: 2899,
    discount: 52,
    gsm: '300 GSM Brushed Twill',
    rating: 4.9,
    reviews: 320,
    badge: 'NEW DROP',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy 300 GSM brushed cotton twill flannel. Perfect as an overshirt or mid-layer over tees with drop-shoulder silhouette.',
    specs: ['300 GSM Heavy brushed flannel', 'Tortoiseshell button closures', 'Dual chest flap pockets', 'Relaxed skater fit'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 9,
    title: 'Matte Black Water-Repellent Puffer Jacket',
    category: 'jackets',
    price: 2799,
    origPrice: 6299,
    discount: 56,
    gsm: 'Eco-Down 700 Fill Power',
    rating: 4.9,
    reviews: 388,
    badge: 'SUPER STEAL',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
    description: 'Cruelty-free 700 fill-power recycled insulation. Cloud-like warmth without bulkiness. Matte water-resistant shell withstands rain and winter chills.',
    specs: ['700 Fill-power eco down', 'Matte waterproof exterior finish', 'Fleece-lined handwarmer pockets', 'Concealed storm hood'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 10,
    title: 'Relaxed Wide-Wale Corduroy Skater Trousers',
    category: 'denim',
    price: 1649,
    origPrice: 3299,
    discount: 50,
    gsm: '340 GSM 8-Wale Corduroy',
    rating: 4.8,
    reviews: 215,
    badge: 'ESSENTIAL',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
    description: 'Textured 8-wale heavy cotton corduroy trousers with elasticated back waist, deep front slant pockets, and a vintage baggy cut.',
    specs: ['340 GSM 100% Cotton Corduroy', 'Elasticated back waistband', 'Deep durable pockets', 'Straight wide-leg drape'],
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: 11,
    title: 'Retro Blokecore Oversized Football Jersey',
    category: 'jerseys',
    price: 999,
    origPrice: 2199,
    discount: 55,
    gsm: '240 GSM Breathable Aero-Mesh',
    rating: 4.9,
    reviews: 540,
    badge: 'BLOKECORE HIT',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1577210897949-1f56f9435824?auto=format&fit=crop&w=800&q=80',
    description: 'Vintage European pitch aesthetic with striped rib-knit V-neck, embroidered crest, and drop-shoulder streetwear cut. Engineered in ultra-breathable moisture-wicking aero-mesh.',
    specs: ['240 GSM Breathable honeycomb aero-mesh', 'Ribbed retro V-neck collar', 'Sweat-wicking athletic tech', 'Boxy drop-shoulder pitch drape'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 12,
    title: 'Samba Noir Streetwear Football Jersey',
    category: 'jerseys',
    price: 1049,
    origPrice: 2299,
    discount: 54,
    gsm: 'Jacquard Aero-Knit 220 GSM',
    rating: 4.8,
    reviews: 380,
    badge: 'TOP QUALITY',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    description: 'Matte black jacquard weave with subtle geometric sublimation and golden badge accents. Perfect for turf nights, college fests, and game days.',
    specs: ['Jacquard knit breathable structure', 'Thermal-pressed silicone crest', 'Raglan comfort sleeve cut', 'Quick-dry anti-odor treatment'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 13,
    title: 'Bleed Blue \'92 Heritage Cricket Jersey',
    category: 'jerseys',
    price: 1149,
    origPrice: 2499,
    discount: 54,
    gsm: '230 GSM Diamond Mesh',
    rating: 5.0,
    reviews: 620,
    badge: 'CRICKET ICON',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    description: 'Iconic retro Indian cricket heritage reimagined for the modern streetwear generation. Features vintage tricolor shoulder chevrons, polo collar, and relaxed fit.',
    specs: ['230 GSM Diamond-knit athletic mesh', 'Retro polo button collar', 'High-definition sublimation that never fades', 'Anti-chafing flatlock stitching'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 14,
    title: 'Midnight Edition Performance Cricket Jersey',
    category: 'jerseys',
    price: 999,
    origPrice: 2199,
    discount: 55,
    gsm: '210 GSM Aero-Vent Mesh',
    rating: 4.9,
    reviews: 295,
    badge: 'NEW DROP',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80',
    description: 'Stealth charcoal cricket jersey engineered with laser-perforated side cooling panels and raglan mobility cuts for pitch action and turf sessions.',
    specs: ['Laser-cut side ventilation', '210 GSM Dry-fit breathable poly', 'Ribbed low-profile athletic collar', 'Fade-proof screenprint'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 15,
    title: 'French Flax Organic Linen-Cotton Slub Tee',
    category: 'linen',
    price: 899,
    origPrice: 1999,
    discount: 55,
    gsm: '200 GSM Linen-Cotton Slub',
    rating: 4.8,
    reviews: 410,
    badge: 'PURE LINEN',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80',
    description: '55% Normandy French Flax blended with 45% organic combed cotton. Gives natural textured breathability, keeping you breezy and cool under scorching Indian heat.',
    specs: ['55% French Flax Linen, 45% Cotton', 'Natural breathable textured slub', 'Heat-dissipating open weave', 'Pre-washed anti-stiffness feel'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 16,
    title: 'Resort Slub Linen Open-Collar Boxy Shirt-Tee',
    category: 'linen',
    price: 1199,
    origPrice: 2599,
    discount: 54,
    gsm: '220 GSM 100% Pure Linen',
    rating: 4.9,
    reviews: 330,
    badge: 'SUMMER HIT',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    description: '100% Pure European flax linen with a relaxed Cuban camp collar and real coconut shell buttons. Wear buttoned up as a breezy tee or open over a tank.',
    specs: ['100% Pure European Flax Linen', 'Relaxed Cuban camp-collar cut', 'Real sustainable coconut shell buttons', 'Effortless drape that softens with every wash'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 17,
    title: 'Mineral-Washed Slub Linen Pocket Tee',
    category: 'linen',
    price: 849,
    origPrice: 1799,
    discount: 53,
    gsm: '210 GSM Linen Blend',
    rating: 4.7,
    reviews: 275,
    badge: 'CLEAN FIT',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    description: 'Garment-dyed linen-cotton blend with an authentic vintage mineral wash. Features a single chest patch pocket and relaxed drop-shoulder cut.',
    specs: ['60% Linen, 40% Combed Cotton', 'Reinforced chest patch pocket', 'Vintage mineral pigment dye', 'Relaxed boxy summer silhouette'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 18,
    title: 'Textured Waffle-Knit Matching Co-Ord Set',
    category: 'coords',
    price: 1699,
    origPrice: 3699,
    discount: 54,
    gsm: '300 GSM Honeycomb Waffle',
    rating: 4.9,
    reviews: 485,
    badge: 'MATCHING SET',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    description: '2-Piece matching set: Heavyweight textured waffle boxy tee and matching drawstring relaxed shorts. The easiest 10/10 fit for weekend hangs and campus chill.',
    specs: ['Complete 2-Piece Set (Tee + Shorts)', '300 GSM Heavy waffle honeycomb knit', 'Elastic waistband with dipped drawcord', 'Pre-shrunk anti-pill finish'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 19,
    title: 'Breezy Pure Linen Matching Resort Co-Ord Set',
    category: 'coords',
    price: 1999,
    origPrice: 4299,
    discount: 53,
    gsm: '220 GSM Pure Flax Linen',
    rating: 5.0,
    reviews: 310,
    badge: 'VIP DROP',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    description: 'Head-to-toe pure linen set: includes breathable short-sleeve resort camp shirt and tailored linen drawstring shorts with deep phone pockets.',
    specs: ['Complete 2-Piece Linen Fit', '100% Breathable European Flax', 'Deep phone pockets + rear pocket', 'Supreme airflow for warm holidays'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 20,
    title: 'Heavy French Terry Matching Street Track Set',
    category: 'coords',
    price: 1799,
    origPrice: 3899,
    discount: 54,
    gsm: '340 GSM Heavy Cotton Terry',
    rating: 4.9,
    reviews: 395,
    badge: 'CAMPUS STAPLE',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=800&q=80',
    description: '2-Piece heavyweight track set: structured oversized boxy tee and heavy French Terry cargo sweatshorts with secure zippered pockets.',
    specs: ['Complete 2-Piece Set (Oversized Tee + Cargo Shorts)', '340 GSM 100% Cotton French Terry', 'Zippered utility pocket on shorts', 'Ultra-durable double-needle construction'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 21,
    title: 'Retro Blokecore Pitch Matching Jersey & Shorts Set',
    category: 'coords',
    price: 1599,
    origPrice: 3499,
    discount: 54,
    gsm: '240 GSM Athletic Aero-Mesh',
    rating: 4.8,
    reviews: 260,
    badge: 'FULL KIT',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=80',
    description: 'Complete vintage pitch uniform: retro striped V-neck football jersey paired with matching vented mesh shorts. Ready for turf match or festival.',
    specs: ['Complete 2-Piece Set (Jersey + Shorts)', '240 GSM Moisture-wicking aero-mesh', 'Contrast retro piping details', 'Internal drawstring waist'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 22,
    title: 'Japanese "Neo-Kanji" Streetwear Graphic Tee',
    category: 'tees',
    price: 899,
    origPrice: 1899,
    discount: 53,
    gsm: '280 GSM Pure Cotton',
    rating: 4.9,
    reviews: 412,
    badge: 'TRENDING FIT',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    description: 'Harajuku-inspired graphic printed on ultra-dense 280 GSM combed cotton. Ribbed collar stays flat and tight wash after wash.',
    specs: ['280 GSM 100% Combed Cotton', 'Japanese typography backprint', 'Relaxed boxy cut with drop shoulders', 'Bio-washed anti-pilling fabric'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 23,
    title: 'Boxy Minimalist Heavyweight Solid Pocket Tee',
    category: 'tees',
    price: 749,
    origPrice: 1599,
    discount: 53,
    gsm: '270 GSM Compact Yarn',
    rating: 4.7,
    reviews: 520,
    badge: 'ESSENTIAL',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: 'Zero loud logos, pure silhouette perfection. Crafted from heavy compact yarn cotton with reinforced front patch pocket.',
    specs: ['270 GSM Compact-spun cotton', 'Minimalist front chest pocket', 'Wide ribbed neckband', 'Boxy drop shoulder cut'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 24,
    title: 'Vintage Acid-Wash "World Tour" Heavy Band Tee',
    category: 'tees',
    price: 899,
    origPrice: 1899,
    discount: 53,
    gsm: '280 GSM Heavy Acid-Wash',
    rating: 4.9,
    reviews: 460,
    badge: 'STEAL DEAL',
    badgeType: 'steal',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    description: 'Subtle distress detailing, authentic vintage acid-wash pattern, and cracked gothic tour print. 280 GSM cotton ensures substantial weight.',
    specs: ['280 GSM Pure cotton jersey', 'Acid-wash vintage hand processing', 'Cracked screenprint styling', 'Reinforced collar & hem'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 25,
    title: 'Mineral-Wash Graphic "Metropolis" Long-Sleeve Tee',
    category: 'tees',
    price: 949,
    origPrice: 1999,
    discount: 53,
    gsm: '260 GSM Carbon Cotton',
    rating: 4.8,
    reviews: 310,
    badge: 'NEW DROP',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80',
    description: 'Heavyweight long sleeve skate tee with faded cyberpunk graphics along both sleeves and back. Elastic ribbed cuffs for stacked wrist drape.',
    specs: ['260 GSM Heavy long-sleeve cotton', 'Full sleeve graphic screen-prints', 'Pre-washed vintage patina', 'Ribbed cuffs and crew collar'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 26,
    title: 'Heavyweight 400 GSM Drop-Shoulder Zip Hoodie',
    category: 'hoodies',
    price: 1699,
    origPrice: 3799,
    discount: 55,
    gsm: '400 GSM Heavy Fleece',
    rating: 4.9,
    reviews: 345,
    badge: 'BESTSELLER',
    badgeType: 'trending',
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80',
    description: 'Massive 400 GSM fleece with dual silver metal zipper hardware. Double-layered hood that stays upright without collapsing.',
    specs: ['400 GSM Dense Cotton Fleece', 'Dual-way metal zipper', 'Oversized boxy streetwear drape', 'Reinforced waist & wrist ribbing'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 27,
    title: '90s Carpenter Utility Denim with Tool Loop',
    category: 'denim',
    price: 1899,
    origPrice: 4199,
    discount: 55,
    gsm: '14 oz Heavyweight Denim',
    rating: 4.8,
    reviews: 278,
    badge: 'MUST HAVE',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80',
    description: 'Authentic 90s skate carpenter pants in 14 oz heavy indigo denim with triple-stitched utility pocket and hammer loop.',
    specs: ['14 oz Ring-spun durable cotton denim', 'Triple needle reinforced seams', 'Authentic utility tool pockets', 'Relaxed baggy straight-leg silhouette'],
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: 28,
    title: 'Vintage Washed Olive Relaxed Cargo Joggers',
    category: 'cargoes',
    price: 1449,
    origPrice: 2999,
    discount: 52,
    gsm: '320 GSM Cotton Twill',
    rating: 4.9,
    reviews: 490,
    badge: 'TOP QUALITY',
    badgeType: 'quality',
    image: 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80',
    description: 'Mineral washed army olive cargo joggers with elastic drawstring waistband, 6 deep utility pockets, and tapered cuffs.',
    specs: ['320 GSM Heavy cotton twill', 'Elasticated drawstring waist', '6 Ergonomic cargo pockets', 'Vintage mineral wash finish'],
    sizes: ['28', '30', '32', '34', '36']
  }
];

function formatINR(val) {
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

// =================================================================
// 2. COUPON DATABASE
// =================================================================
const COUPONS = {
  'VYRATEEN35': { discountPercent: 35, type: 'percent', label: '35% Teen Welcome Drop', minOrder: 0 },
  'FREEDELIVERY': { freeShipping: true, type: 'shipping', label: '100% Free Express Delivery', minOrder: 0 },
  'VYRA500': { discountFlat: 500, type: 'flat', label: '₹500 Off Multi-Fit Bonus', minOrder: 1999 }
};

// =================================================================
// 3. PINCODE DATABASE (Indian Courier Delivery Verification)
// =================================================================
const PINCODE_DIRECTORY = {
  // Delhi NCR
  '110001': { city: 'New Delhi (Connaught Place)', state: 'Delhi', days: '1-2 Days', cod: true },
  '110007': { city: 'Delhi University (North Campus)', state: 'Delhi', days: '1-2 Days', cod: true },
  '110016': { city: 'Hauz Khas / IIT Delhi', state: 'Delhi', days: '1-2 Days', cod: true },
  '201301': { city: 'Noida', state: 'Uttar Pradesh', days: '1-2 Days', cod: true },
  '122001': { city: 'Gurugram', state: 'Haryana', days: '1-2 Days', cod: true },
  
  // Mumbai
  '400001': { city: 'Mumbai (Fort / Colaba)', state: 'Maharashtra', days: '2-3 Days', cod: true },
  '400076': { city: 'Powai (IIT Bombay Campus)', state: 'Maharashtra', days: '2-3 Days', cod: true },
  '400050': { city: 'Bandra West', state: 'Maharashtra', days: '2-3 Days', cod: true },
  
  // Bengaluru
  '560001': { city: 'Bengaluru Central', state: 'Karnataka', days: '2-3 Days', cod: true },
  '560034': { city: 'Koramangala, Bengaluru', state: 'Karnataka', days: '2-3 Days', cod: true },
  '560095': { city: 'Koramangala 8th Block, Bengaluru', state: 'Karnataka', days: '2-3 Days', cod: true },
  
  // Hyderabad & Chennai & Kolkata
  '500001': { city: 'Hyderabad', state: 'Telangana', days: '2-3 Days', cod: true },
  '600001': { city: 'Chennai Central', state: 'Tamil Nadu', days: '2-3 Days', cod: true },
  '700001': { city: 'Kolkata', state: 'West Bengal', days: '2-3 Days', cod: true },
  '380001': { city: 'Ahmedabad', state: 'Gujarat', days: '2-3 Days', cod: true },
  '411001': { city: 'Pune Central', state: 'Maharashtra', days: '2-3 Days', cod: true },
  '302001': { city: 'Jaipur', state: 'Rajasthan', days: '2-3 Days', cod: true },
  '226001': { city: 'Lucknow', state: 'Uttar Pradesh', days: '2-3 Days', cod: true },
  '160001': { city: 'Chandigarh', state: 'Punjab/Haryana', days: '2-3 Days', cod: true }
};

function verifyPincode(pin) {
  const cleanPin = pin.trim();
  if (!/^\d{6}$/.test(cleanPin)) {
    return { valid: false, message: 'Please enter a valid 6-digit Indian PIN code.' };
  }

  // Check known directory first
  if (PINCODE_DIRECTORY[cleanPin]) {
    const info = PINCODE_DIRECTORY[cleanPin];
    return {
      valid: true,
      serviceable: true,
      city: info.city,
      state: info.state,
      days: info.days,
      cod: info.cod,
      message: `Delivery Available to ${info.city}, ${info.state}! Estimated arrival in ${info.days} via BlueDart / Delhivery Priority Air. Cash on Delivery (COD) & UPI available.`
    };
  }

  // Generalized Indian Pincode validation (First digit 1-8 are standard Indian postal zones)
  const firstDigit = parseInt(cleanPin[0], 10);
  if (firstDigit >= 1 && firstDigit <= 8) {
    return {
      valid: true,
      serviceable: true,
      city: 'Local Postal Division',
      state: 'India',
      days: '3-4 Days',
      cod: true,
      message: `Delivery Available to PIN ${cleanPin}! Estimated arrival in 3-4 business days via Delhivery Priority. Pre-paid UPI and Cash on Delivery both supported.`
    };
  }

  return {
    valid: true,
    serviceable: false,
    message: `Delivery is currently not serviceable to PIN ${cleanPin}. Please try an alternate campus or home address.`
  };
}

// =================================================================
// 4. TRACKING DATABASE (Live Simulation) & COMMUNITY DEFAULTS
// =================================================================
const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
];

const DEFAULT_FEEDBACKS = [
  {
    name: 'Riya K.',
    topic: 'Clothing Quality',
    rating: 5,
    message: 'Ordered the Retro Blokecore Football Jersey & Parachute Cargoes via Cash on Delivery. The 240 GSM mesh feels insane for ₹999!',
    date: '2 days ago'
  },
  {
    name: 'Kabir M.',
    topic: 'Fit & Sizing',
    rating: 5,
    message: 'Swapped my hoodie from M to L using the 7-Days Return Policy—pickup guy came to my hostel gate the very next morning for free.',
    date: '4 days ago'
  },
  {
    name: 'Ananya S.',
    topic: 'Pricing & Offers',
    rating: 5,
    message: 'VYRATEEN35 + heavy 380 GSM cotton is unbeatable on a college pocket-money budget. Zero shrinkage after 4 washes.',
    date: '1 week ago'
  }
];

const TRACKING_DATA = {
  '#VYRA-89240': {
    orderId: '#VYRA-89240',
    date: 'Today, 11:20 AM',
    eta: 'Arriving Today by 5:30 PM',
    status: 'Out For Delivery in Delhi NCR (COD)',
    paymentMethod: 'Cash on Delivery (COD)',
    step: 4,
    carrier: 'BlueDart Air Express (Rider: Rahul S.)',
    address: 'Room 204, North Campus Boys Hostel, New Delhi',
    items: [
      { title: 'Acid-Wash "Overdrive" Boxy Hoodie', size: 'L', qty: 1, price: 1499, image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=150&q=80' },
      { title: 'Cyber-Tokyo 280 GSM Graphic Tee', size: 'L', qty: 1, price: 799, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=150&q=80' }
    ],
    total: '₹2,298'
  },
  '#VYRA-72104': {
    orderId: '#VYRA-72104',
    date: 'Yesterday, 3:45 PM',
    eta: 'Estimated Delivery in 2 Days',
    status: 'Quality Verification Passed',
    paymentMethod: 'UPI',
    step: 1,
    carrier: 'VYRA QC Lab, Surat (Inspector #09)',
    address: 'Flat 402, Green Glen Heights, Koramangala, Bengaluru',
    items: [
      { title: 'Tactical Parachute Cargoes', size: '32', qty: 1, price: 1599, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=150&q=80' }
    ],
    total: '₹1,599'
  },
  '#VYRA-99411': {
    orderId: '#VYRA-99411',
    date: '3 Days Ago',
    eta: 'Delivered • 7-Day Return Window Active',
    status: 'Delivered Successfully (7-Day Return Eligible)',
    paymentMethod: 'Cash on Delivery (COD)',
    step: 4,
    carrier: 'Delhivery Priority Cargo',
    address: 'Hostel 7, IIT Bombay Campus, Powai, Mumbai',
    items: [
      { title: 'Matte Black Water-Repellent Puffer Jacket', size: 'L', qty: 1, price: 2799, image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=150&q=80' }
    ],
    total: '₹2,799'
  }
};

function findTrackingOrder(code) {
  if (!code) return null;
  const clean = code.trim().toUpperCase();
  if (TRACKING_DATA[clean]) return TRACKING_DATA[clean];
  const vyraAlias = clean.replace('#VV-', '#VYRA-');
  return TRACKING_DATA[vyraAlias] || null;
}

// =================================================================
// 5. REACTIVE APPLICATION STATE
// =================================================================
class AppState {
  constructor() {
    this.currentView = 'home';
    this.cart = this.loadCart();
    this.profile = this.loadProfile();
    this.orders = this.loadOrders();
    this.feedbacks = this.loadFeedbacks();
    this.returns = this.loadReturns();
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.sortBy = 'featured';
    this.appliedCoupon = COUPONS['VYRATEEN35']; // default welcome discount
    this.wishlist = new Set([1, 4]);
    this.activeTrackingOrder = TRACKING_DATA['#VYRA-89240'];

    // Merge saved user orders into TRACKING_DATA
    this.orders.forEach(ord => {
      if (ord.orderId && !TRACKING_DATA[ord.orderId]) {
        TRACKING_DATA[ord.orderId] = ord;
      }
    });

    // State for the dedicated Quick Place Order Modal
    this.orderModalProduct = null;
    this.orderModalSize = this.profile.size || 'L';
    this.orderModalQty = 1;
    this.orderModalPincode = this.profile.pincode || '110001';
  }

  loadProfile() {
    const defaults = {
      name: 'VYRA Guest',
      email: '',
      handle: '@vyra_member',
      phone: '',
      campus: 'India',
      size: 'L',
      waist: '32',
      address: '',
      pincode: '',
      avatar: AVATAR_PRESETS[0],
      coins: 100
    };
    try {
      const saved = localStorage.getItem('vyra_user_profile');
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch (e) {
      return defaults;
    }
  }

  saveProfile() {
    try {
      localStorage.setItem('vyra_user_profile', JSON.stringify(this.profile));
    } catch (e) {
      console.warn('Could not save profile', e);
    }
  }

  loadOrders() {
    try {
      const saved = localStorage.getItem('vyra_orders');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  }

  saveOrders() {
    try {
      localStorage.setItem('vyra_orders', JSON.stringify(this.orders));
    } catch (e) {}
  }

  loadFeedbacks() {
    try {
      const saved = localStorage.getItem('vyra_feedbacks');
      return saved ? JSON.parse(saved) : DEFAULT_FEEDBACKS;
    } catch (e) {
      return DEFAULT_FEEDBACKS;
    }
  }

  saveFeedbacks() {
    try {
      localStorage.setItem('vyra_feedbacks', JSON.stringify(this.feedbacks));
    } catch (e) {}
  }

  loadReturns() {
    try {
      const saved = localStorage.getItem('vyra_returns');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  saveReturns() {
    try {
      localStorage.setItem('vyra_returns', JSON.stringify(this.returns));
    } catch (e) {}
  }

  loadCart() {
    try {
      const saved = localStorage.getItem('vyra_cart') || localStorage.getItem('dripvault_cart');
      return saved ? JSON.parse(saved) : [
        {
          id: 1,
          title: 'Acid-Wash "Overdrive" Boxy Hoodie',
          price: 1499,
          size: 'L',
          image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80',
          qty: 1
        }
      ];
    } catch (e) {
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem('vyra_cart', JSON.stringify(this.cart));
    } catch (e) {
      console.warn('Could not save cart', e);
    }
  }

  addToCart(product, size = null) {
    const chosenSize = size || product.sizes[0];
    const existingIndex = this.cart.findIndex(
      item => item.id === product.id && item.size === chosenSize
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].qty += 1;
    } else {
      this.cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        size: chosenSize,
        image: product.image,
        qty: 1
      });
    }

    this.saveCart();
    renderCart();
  }

  updateQty(index, delta) {
    if (this.cart[index]) {
      this.cart[index].qty += delta;
      if (this.cart[index].qty <= 0) {
        this.cart.splice(index, 1);
        showToast('Item removed from bag', 'trash');
      }
      this.saveCart();
      renderCart();
    }
  }

  removeItem(index) {
    if (this.cart[index]) {
      this.cart.splice(index, 1);
      this.saveCart();
      renderCart();
      showToast('Item removed from bag', 'trash');
    }
  }

  toggleWishlist(productId) {
    if (this.wishlist.has(productId)) {
      this.wishlist.delete(productId);
      showToast('Removed from saved fits', 'heart-off');
    } else {
      this.wishlist.add(productId);
      showToast('Saved to your Wishlist!', 'heart');
    }
    renderProducts();
    updateWishlistCount();
  }
}

const state = new AppState();

function isUserSignedUp() {
  try {
    return localStorage.getItem('vyra_signed_up') === 'true';
  } catch (e) {
    return false;
  }
}

function openSignupPopup() {
  const modal = document.getElementById('signupPopupModal');
  if (!modal) return;
  modal.style.display = 'flex';
  modal.classList.add('active');
  if (window.lucide) lucide.createIcons();
  const nameInput = document.getElementById('signupNameInput');
  if (nameInput) setTimeout(() => nameInput.focus(), 120);
}

function initSignupPopup() {
  const modal = document.getElementById('signupPopupModal');
  const form = document.getElementById('newUserSignupForm');
  const nameInput = document.getElementById('signupNameInput');
  const phoneInput = document.getElementById('signupPhoneInput');
  const errorMsg = document.getElementById('signupErrorMsg');
  if (!modal || !form) return;

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 10);
      if (errorMsg) errorMsg.style.display = 'none';
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (errorMsg) errorMsg.style.display = 'none';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (nameInput ? nameInput.value : '').trim();
    const phone = (phoneInput ? phoneInput.value : '').replace(/\D/g, '').trim();

    if (name.length < 2) {
      if (errorMsg) {
        errorMsg.textContent = 'Please enter your name (at least 2 characters).';
        errorMsg.style.display = 'block';
      }
      if (nameInput) nameInput.focus();
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      if (errorMsg) {
        errorMsg.textContent = 'Please enter a valid 10-digit mobile number.';
        errorMsg.style.display = 'block';
      }
      if (phoneInput) phoneInput.focus();
      return;
    }

    try {
      localStorage.setItem('vyra_signed_up', 'true');
    } catch (err) {}

    const generatedHandle = `@${name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'vyra_teen'}`;
    state.profile = {
      ...state.profile,
      name,
      phone,
      handle: generatedHandle,
      email: state.profile.email === 'aarav.sharma@du.ac.in' ? '' : state.profile.email
    };
    state.saveProfile();
    renderProfileCard();

    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
    showToast(`Welcome to VYRA, ${name}! 🎉`, 'sparkles');

    setTimeout(() => {
      openPopup();
    }, 450);
  });
}

// =================================================================
// 6. DOM INITIALIZATION
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  initNavigation();
  initSignupPopup();
  initOfferPopup();
  initOffersMinimize();
  initSearchAndFilter();
  initCartDrawer();
  initOrderModal();
  initFeedbackModal();
  initReturnPolicyModal();
  initFlashTimer();
  initTracker();
  initProfile();
  renderProfileCard();

  renderProducts();
  renderCart();
  renderStealsUnder25();
  updateCategoryCounts();
  updateWishlistCount();

  if (!isUserSignedUp()) {
    openSignupPopup();
  } else {
    setTimeout(() => {
      openPopup();
    }, 650);
  }
});

// =================================================================
// 7. PLACE ORDER & PINCODE DELIVERY CHECKER MODAL (FULL ORDER LIST)
// =================================================================
function calculateOrderTotals(subtotal) {
  const FREE_SHIPPING_THRESHOLD = 999;
  let shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 99;
  let discount = 0;
  let couponApplied = false;

  if (state.appliedCoupon && subtotal > 0) {
    const minOrder = state.appliedCoupon.minOrder || 0;
    if (subtotal >= minOrder) {
      couponApplied = true;
      if (state.appliedCoupon.type === 'percent') {
        discount = (subtotal * state.appliedCoupon.discountPercent) / 100;
      } else if (state.appliedCoupon.type === 'flat') {
        discount = Math.min(subtotal, state.appliedCoupon.discountFlat);
      } else if (state.appliedCoupon.type === 'shipping') {
        shippingCost = 0;
      }
    }
  }

  const finalTotal = Math.max(0, subtotal - discount + (subtotal > 0 ? shippingCost : 0));
  return { subtotal, shippingCost, discount, finalTotal, couponApplied };
}

function getPaymentMethodLabel(mode) {
  if (mode === 'cod') return 'Cash on Delivery (COD)';
  if (mode === 'upi') return 'UPI (Instant)';
  return 'Card / NetBanking';
}

function updatePaymentMethodUI(selectedMode) {
  const hiddenInput = document.getElementById('orderPaymentMethod');
  const cards = document.querySelectorAll('#paymentMethodsGrid .payment-option-card');
  const codBanner = document.getElementById('codInfoBanner');

  if (hiddenInput) hiddenInput.value = selectedMode;
  cards.forEach(card => {
    card.classList.toggle('active', card.dataset.payment === selectedMode);
  });

  if (codBanner) {
    if (selectedMode === 'cod') {
      codBanner.innerHTML = `<i data-lucide="check-circle-2"></i> <span><strong>Cash on Delivery Selected:</strong> Pay ₹0 extra COD fee. Inspect parcel on arrival — backed by our <strong>7-Days Return Policy</strong>.</span>`;
    } else if (selectedMode === 'upi') {
      codBanner.innerHTML = `<i data-lucide="smartphone"></i> <span><strong>UPI Instant Selected:</strong> Pay via GPay, PhonePe, Paytm or BHIM. Covered by our <strong>7-Days Return Policy</strong>.</span>`;
    } else {
      codBanner.innerHTML = `<i data-lucide="credit-card"></i> <span><strong>Card / NetBanking Selected:</strong> 256-bit SSL secured. Instant refund within <strong>7-Days Return Policy</strong>.</span>`;
    }
    if (window.lucide) lucide.createIcons();
  }
}

function initOrderModal() {
  const modal = document.getElementById('orderModal');
  const closeBtn = document.getElementById('closeOrderModalBtn');
  const pincodeInput = document.getElementById('deliveryPincodeInput');
  const checkPincodeBtn = document.getElementById('checkPincodeBtn');
  const pincodeStatusBox = document.getElementById('pincodeStatusBox');
  const orderForm = document.getElementById('instantOrderForm');
  const applyPromoBtn = document.getElementById('orderApplyCouponBtn');
  const promoInput = document.getElementById('orderPromoInput');

  // Close modal
  const closeModal = () => {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Payment method cards (COD, UPI, Card)
  document.querySelectorAll('#paymentMethodsGrid .payment-option-card').forEach(card => {
    card.addEventListener('click', () => {
      updatePaymentMethodUI(card.dataset.payment);
    });
  });

  // Check Pincode button handler
  if (checkPincodeBtn) {
    checkPincodeBtn.addEventListener('click', () => {
      const pin = pincodeInput.value.trim();
      state.orderModalPincode = pin;
      const result = verifyPincode(pin);

      if (!result.valid) {
        pincodeStatusBox.className = 'pincode-status-box unserviceable';
        pincodeStatusBox.innerHTML = `<i data-lucide="alert-circle"></i> <span>${result.message}</span>`;
        pincodeStatusBox.style.display = 'flex';
        if (window.lucide) lucide.createIcons();
        return;
      }

      if (result.serviceable) {
        pincodeStatusBox.className = 'pincode-status-box serviceable';
        pincodeStatusBox.innerHTML = `<i data-lucide="check-circle-2"></i> <span>${result.message}</span>`;
        pincodeStatusBox.style.display = 'flex';
        showToast(`Delivery & COD available to PIN ${pin}!`, 'truck');
      } else {
        pincodeStatusBox.className = 'pincode-status-box unserviceable';
        pincodeStatusBox.innerHTML = `<i data-lucide="x-circle"></i> <span>${result.message}</span>`;
        pincodeStatusBox.style.display = 'flex';
      }

      if (window.lucide) lucide.createIcons();
    });
  }

  // Quick coupon chips inside Order Modal
  document.querySelectorAll('.coupon-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const code = chip.dataset.apply;
      if (COUPONS[code]) {
        const subtotal = state.cart.reduce((sum, it) => sum + (it.price * it.qty), 0);
        if (subtotal < (COUPONS[code].minOrder || 0)) {
          showToast(`${code} requires minimum cart of ${formatINR(COUPONS[code].minOrder)}.`, 'alert-circle');
          return;
        }
        state.appliedCoupon = COUPONS[code];
        if (promoInput) promoInput.value = code;
        showToast(`Applied coupon: ${COUPONS[code].label}!`, 'sparkles');
        updateOrderModalCalculations();
        renderCart();
      }
    });
  });

  // Apply Coupon inside Order Modal
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (COUPONS[code]) {
        const subtotal = state.cart.reduce((sum, it) => sum + (it.price * it.qty), 0);
        if (subtotal < (COUPONS[code].minOrder || 0)) {
          showToast(`${code} requires minimum cart of ${formatINR(COUPONS[code].minOrder)}.`, 'alert-circle');
          return;
        }
        state.appliedCoupon = COUPONS[code];
        showToast(`Applied ${COUPONS[code].label}!`, 'sparkles');
        updateOrderModalCalculations();
        renderCart();
      } else {
        showToast('Invalid coupon code! Try VYRATEEN35 or FREEDELIVERY', 'alert-circle');
      }
    });
  }

  // Form submit -> Confirm & Place Order with FULL ORDER LIST!
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.cart.length === 0) {
        showToast('Your order list is empty! Please add items before placing an order.', 'alert-triangle');
        return;
      }

      const pin = pincodeInput.value.trim();
      const pinCheck = verifyPincode(pin);

      if (!pinCheck.valid || !pinCheck.serviceable) {
        showToast('Please enter a serviceable 6-digit delivery PIN code.', 'alert-triangle');
        pincodeInput.focus();
        return;
      }

      const customerName = document.getElementById('orderCustomerName').value.trim();
      const customerPhone = document.getElementById('orderCustomerPhone').value.trim();
      const customerAddress = document.getElementById('orderCustomerAddress').value.trim();
      const paymentModeRaw = document.getElementById('orderPaymentMethod').value || 'cod';
      const paymentLabel = getPaymentMethodLabel(paymentModeRaw);

      // Generate real-time Order ID
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const orderId = `#VYRA-${randomNum}`;

      const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const { finalTotal } = calculateOrderTotals(subtotal);

      // Capture snapshot of all ordered items
      const orderItems = state.cart.map(item => ({
        title: item.title,
        size: item.size,
        qty: item.qty,
        price: item.price,
        image: item.image
      }));

      const newOrder = {
        orderId: orderId,
        date: 'Just now',
        eta: `Expected in ${pinCheck.days || '2-3 business days'} to PIN ${pin}`,
        status: `Order Placed (${paymentLabel}) • Quality Check In-Progress`,
        paymentMethod: paymentLabel,
        customerName: customerName,
        customerEmail: state.profile.email,
        step: 0,
        carrier: 'BlueDart Express Air VIP',
        address: `${customerAddress}, PIN: ${pin} (Ph: ${customerPhone})`,
        items: orderItems,
        total: formatINR(finalTotal)
      };

      // Add to Tracking Database & Profile Orders
      TRACKING_DATA[orderId] = newOrder;
      state.activeTrackingOrder = newOrder;
      state.orders.unshift(newOrder);
      state.saveOrders();

      // Award +100 Drip Coins
      state.profile.coins = (state.profile.coins || 0) + 100;
      state.saveProfile();
      renderProfileCard();

      // Clear the active cart and persist
      state.cart = [];
      state.saveCart();
      renderCart();

      closeModal();
      showToast(`🎉 Order Placed (${paymentLabel})! Tracking ID: ${orderId}`, 'package-check');

      // Smoothly redirect straight into the Live Order Tracker!
      setTimeout(() => {
        const trackerNavBtn = document.querySelector('[data-view="tracker"]');
        if (trackerNavBtn) trackerNavBtn.click();

        const trackingInput = document.getElementById('trackingCodeInput');
        if (trackingInput) trackingInput.value = orderId;
        renderTrackerResult(state.activeTrackingOrder);
      }, 450);
    });
  }
}

function openOrderModal(product = null, preferredSize = null) {
  // If product is provided, add it directly to cart
  if (product) {
    const chosenSize = preferredSize || product.sizes[0];
    state.addToCart(product, chosenSize);
  }

  if (state.cart.length === 0) {
    showToast('Your bag is empty! Add fits from the home catalog.', 'alert-triangle');
    return;
  }

  // Sync user's customized Profile details into checkout inputs
  const nameInput = document.getElementById('orderCustomerName');
  const phoneInput = document.getElementById('orderCustomerPhone');
  const addrInput = document.getElementById('orderCustomerAddress');
  const pinInput = document.getElementById('deliveryPincodeInput');

  if (nameInput && state.profile.name && state.profile.name !== 'VYRA Guest') nameInput.value = state.profile.name;
  if (phoneInput && state.profile.phone) phoneInput.value = state.profile.phone;
  if (addrInput && state.profile.address) addrInput.value = state.profile.address;
  if (pinInput && state.profile.pincode) pinInput.value = state.profile.pincode;

  updatePaymentMethodUI(document.getElementById('orderPaymentMethod')?.value || 'cod');

  const modal = document.getElementById('orderModal');
  renderOrderModalItems();
  updateOrderModalCalculations();

  // Run initial pincode check only if a 6-digit pincode is pre-filled
  if (pinInput && /^\d{6}$/.test(pinInput.value.trim())) {
    const checkBtn = document.getElementById('checkPincodeBtn');
    if (checkBtn) checkBtn.click();
  }

  modal.style.display = 'flex';
  modal.classList.add('active');
  if (window.lucide) lucide.createIcons();
}

function renderOrderModalItems() {
  const container = document.getElementById('modalOrderItemsList');
  const countEl = document.getElementById('modalOrderItemsCount');
  if (!container) return;

  const totalCount = state.cart.reduce((sum, it) => sum + it.qty, 0);
  if (countEl) countEl.textContent = totalCount;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 1.5rem; color: var(--text-muted);">
        <i data-lucide="shopping-basket" style="width: 36px; height: 36px; margin: 0 auto 0.5rem; display: block; color: var(--text-dim);"></i>
        <p>Your order list is currently empty. Add fresh drops from the catalog!</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = state.cart.map((item, index) => {
    const prod = PRODUCTS.find(p => p.id === item.id) || item;
    const gsmBadge = prod.gsm || 'Premium Cotton';

    return `
      <div class="checkout-order-item" data-index="${index}">
        <img src="${item.image}" alt="${item.title}" class="checkout-item-thumb">
        <div class="checkout-item-info">
          <h5 class="checkout-item-title">${item.title}</h5>
          <div class="checkout-item-meta">
            <span class="neon-chip" style="font-size: 0.65rem; padding: 0.1rem 0.45rem;">${gsmBadge}</span>
            <span style="font-size: 0.725rem; font-weight: 700; background: var(--bg-surface); padding: 0.1rem 0.45rem; border-radius: 4px; border: 1px solid var(--border-color);">Size: ${item.size}</span>
          </div>
        </div>
        <div class="checkout-item-actions">
          <div class="qty-control" style="transform: scale(0.9);">
            <button type="button" class="qty-btn modal-item-dec" data-index="${index}">-</button>
            <span class="qty-number">${item.qty}</span>
            <button type="button" class="qty-btn modal-item-inc" data-index="${index}">+</button>
          </div>
          <span class="checkout-item-price">${formatINR(item.price * item.qty)}</span>
          <button type="button" class="checkout-item-remove" data-remove-index="${index}" title="Remove item">
            <i data-lucide="trash-2" style="width: 15px; height: 15px;"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();

  // Attach interactive events inside the checkout modal
  container.querySelectorAll('.modal-item-dec').forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.index, 10);
      state.updateQty(idx, -1);
      renderOrderModalItems();
      updateOrderModalCalculations();
    };
  });

  container.querySelectorAll('.modal-item-inc').forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.index, 10);
      state.updateQty(idx, 1);
      renderOrderModalItems();
      updateOrderModalCalculations();
    };
  });

  container.querySelectorAll('[data-remove-index]').forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.removeIndex, 10);
      state.removeItem(idx);
      renderOrderModalItems();
      updateOrderModalCalculations();
    };
  });
}

function updateOrderModalCalculations() {
  const modal = document.getElementById('orderModal');
  if (!modal) return;

  const totalQty = state.cart.reduce((sum, it) => sum + it.qty, 0);
  const rawSubtotal = state.cart.reduce((sum, it) => sum + (it.price * it.qty), 0);
  const { subtotal, shippingCost, discount, finalTotal, couponApplied } = calculateOrderTotals(rawSubtotal);

  const modalQtyDisplay = document.getElementById('modalQtyDisplay');
  const modalItemSubtotal = document.getElementById('modalItemSubtotal');
  const modalDiscountDisplay = document.getElementById('modalDiscountDisplay');
  const modalDiscountLine = document.getElementById('modalDiscountLine');
  const modalPromoCodeLabel = document.getElementById('modalPromoCodeLabel');
  const modalShippingDisplay = document.getElementById('modalShippingDisplay');
  const modalFinalTotal = document.getElementById('modalFinalTotal');
  const btnPayAmount = document.getElementById('btnPayAmount');
  const confirmBtn = document.getElementById('confirmOrderSubmitBtn');

  if (modalQtyDisplay) modalQtyDisplay.textContent = totalQty;
  if (modalItemSubtotal) modalItemSubtotal.textContent = formatINR(subtotal);
  if (modalDiscountDisplay) modalDiscountDisplay.textContent = `-${formatINR(discount)}`;
  if (modalDiscountLine) modalDiscountLine.style.display = discount > 0 ? 'flex' : 'none';
  if (modalPromoCodeLabel && state.appliedCoupon && couponApplied) {
    modalPromoCodeLabel.textContent = state.appliedCoupon.label;
  }
  if (modalShippingDisplay) modalShippingDisplay.textContent = shippingCost === 0 ? 'FREE' : formatINR(shippingCost);
  if (modalFinalTotal) modalFinalTotal.textContent = formatINR(finalTotal);
  if (btnPayAmount) btnPayAmount.textContent = formatINR(finalTotal);

  if (confirmBtn) {
    confirmBtn.disabled = state.cart.length === 0;
    confirmBtn.style.opacity = state.cart.length === 0 ? '0.5' : '1';
  }
}

function initOffersMinimize() {
  const minimizePageBtn = document.getElementById('minimizeOffersPageBtn');
  const expandPageBtn = document.getElementById('expandOffersPageBtn');
  const couponsGrid = document.getElementById('offersCouponsGrid');
  const minimizedBar = document.getElementById('offersMinimizedBar');

  if (minimizePageBtn && couponsGrid && minimizedBar) {
    minimizePageBtn.addEventListener('click', () => {
      couponsGrid.style.display = 'none';
      minimizedBar.style.display = 'flex';
      minimizePageBtn.style.display = 'none';
      if (window.lucide) lucide.createIcons();
      showToast('Offers minimized! Click "Show Offers" anytime to expand.', 'info');
    });
  }

  if (expandPageBtn && couponsGrid && minimizedBar && minimizePageBtn) {
    expandPageBtn.addEventListener('click', () => {
      couponsGrid.style.display = 'grid';
      minimizedBar.style.display = 'none';
      minimizePageBtn.style.display = 'inline-flex';
      if (window.lucide) lucide.createIcons();
    });
  }
}

// =================================================================
// 8. POP-UP MODAL (LATEST OFFERS ON OPEN - Ultra-Minimized & Dockable)
// =================================================================
function initOfferPopup() {
  const modal = document.getElementById('offersPopupModal');
  const closeBtn = document.getElementById('closeOffersPopup');
  const minimizeBtn = document.getElementById('minimizeOffersPopup');
  const minimizedPill = document.getElementById('minimizedOffersPill');
  const copyBtn = document.getElementById('popupCopyBtn');
  const claimBtn = document.getElementById('popupClaimAndShopBtn');
  const goOffersBtn = document.getElementById('popupGoOffersBtn');
  const openOffersBtn = document.getElementById('openOffersBtn');
  const heroClaimBtn = document.getElementById('heroClaimOfferBtn');
  const closeAnnouncementBtn = document.getElementById('closeAnnouncementBtn');
  const announcementBar = document.getElementById('announcementBar');

  const closeModal = () => {
    modal.classList.remove('active');
  };

  const minimizeModal = () => {
    closeModal();
    if (minimizedPill) {
      minimizedPill.style.display = 'flex';
      if (window.lucide) lucide.createIcons();
      showToast('Offers minimized! Tap the bottom-left pill anytime to expand.', 'info');
    }
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (minimizeBtn) minimizeBtn.addEventListener('click', minimizeModal);

  if (minimizedPill) {
    minimizedPill.addEventListener('click', () => {
      minimizedPill.style.display = 'none';
      openPopup();
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (openOffersBtn) {
    openOffersBtn.addEventListener('click', () => {
      if (minimizedPill) minimizedPill.style.display = 'none';
      openPopup();
    });
  }

  if (heroClaimBtn) {
    heroClaimBtn.addEventListener('click', () => {
      if (minimizedPill) minimizedPill.style.display = 'none';
      openPopup();
    });
  }

  if (closeAnnouncementBtn && announcementBar) {
    closeAnnouncementBtn.addEventListener('click', () => {
      announcementBar.style.display = 'none';
    });
  }

  if (goOffersBtn) {
    goOffersBtn.addEventListener('click', () => {
      closeModal();
      if (minimizedPill) minimizedPill.style.display = 'none';
      const offersNav = document.querySelector('[data-view="offers"]');
      if (offersNav) offersNav.click();
      showToast('Viewing Latest Exclusive Teen Offers & Promo Codes! 🔥', 'flame');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const code = document.getElementById('popupPromoCode').innerText;
      navigator.clipboard.writeText(code).then(() => {
        copyBtn.innerHTML = `<i data-lucide="check"></i> Copied!`;
        if (window.lucide) lucide.createIcons();
        showToast(`Promo Code ${code} copied!`, 'check-circle');
        setTimeout(() => {
          copyBtn.innerHTML = `<i data-lucide="copy"></i> Copy`;
          if (window.lucide) lucide.createIcons();
        }, 2000);
      });
    });
  }

  if (claimBtn) {
    claimBtn.addEventListener('click', () => {
      state.appliedCoupon = COUPONS['VYRATEEN35'];
      closeModal();
      if (minimizedPill) minimizedPill.style.display = 'none';
      showToast('Code VYRATEEN35 applied! 35% discount active.', 'sparkles');
      renderCart();
      
      const homeNav = document.querySelector('[data-view="home"]');
      if (homeNav) homeNav.click();
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

function openPopup() {
  const modal = document.getElementById('offersPopupModal');
  const minimizedPill = document.getElementById('minimizedOffersPill');
  if (minimizedPill) minimizedPill.style.display = 'none';
  if (modal) {
    modal.classList.add('active');
    if (window.lucide) lucide.createIcons();
  }
}

// =================================================================
// 9. VIEW NAVIGATION
// =================================================================
function initNavigation() {
  const navButtons = document.querySelectorAll('[data-view]');
  const views = document.querySelectorAll('.view');

  function switchView(viewName) {
    state.currentView = viewName;

    views.forEach(v => {
      v.classList.remove('active');
      if (v.id === `${viewName}View`) {
        v.classList.add('active');
      }
    });

    document.querySelectorAll('.desktop-nav .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    document.querySelectorAll('.mobile-bottom-nav .mobile-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.lucide) lucide.createIcons();
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = btn.dataset.view;
      if (targetView) switchView(targetView);
    });
  });

  document.getElementById('navLogo').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('home');
  });

  const exploreFitsBtn = document.getElementById('exploreFitsBtn');
  if (exploreFitsBtn) {
    exploreFitsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('home');
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// =================================================================
// 10. SEARCH, FILTER & SORT ENGINE (Pure Clothing Categories)
// =================================================================
function initSearchAndFilter() {
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const sortSelect = document.getElementById('sortSelect');
  const categoryPills = document.querySelectorAll('.cat-pill');
  const resetSearchBtn = document.getElementById('resetSearchBtn');

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    clearSearchBtn.style.display = state.searchQuery ? 'block' : 'none';
    renderProducts();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderProducts();
    searchInput.focus();
  });

  if (resetSearchBtn) {
    resetSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.searchQuery = '';
      state.activeCategory = 'all';
      categoryPills.forEach(p => p.classList.toggle('active', p.dataset.category === 'all'));
      renderProducts();
    });
  }

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeCategory = pill.dataset.category;
      renderProducts();
    });
  });

  sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });
}

function updateCategoryCounts() {
  const countAll = document.getElementById('countAll');
  if (countAll) countAll.textContent = PRODUCTS.length;
  const totalDropsCount = document.getElementById('totalDropsCount');
  if (totalDropsCount) totalDropsCount.textContent = PRODUCTS.length;
}

function updateWishlistCount() {
  const wishlistCount = document.getElementById('wishlistCount');
  if (wishlistCount) wishlistCount.textContent = state.wishlist.size;
}

// =================================================================
// 11. PRODUCT RENDERING & ADD TO BAG / ORDER POP-UP TRIGGER
// =================================================================
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('noResultsState');
  if (!grid) return;

  let filtered = PRODUCTS.filter(p => {
    const matchesCategory = state.activeCategory === 'all' || p.category === state.activeCategory;
    const matchesSearch = !state.searchQuery || 
      p.title.toLowerCase().includes(state.searchQuery) ||
      p.specs.some(s => s.toLowerCase().includes(state.searchQuery)) ||
      p.gsm.toLowerCase().includes(state.searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (state.sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'discount') {
    filtered.sort((a, b) => b.discount - a.discount);
  } else if (state.sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  grid.innerHTML = filtered.map(product => {
    const isWishlisted = state.wishlist.has(product.id);
    const sizeButtons = product.sizes.map((sz, idx) => `
      <button class="size-btn ${idx === 0 ? 'active' : ''}" data-size="${sz}">${sz}</button>
    `).join('');

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-thumb-box">
          <img src="${product.image}" alt="${product.title}" loading="lazy">
          
          <div class="card-badges">
            <span class="badge-tag ${product.badgeType}">${product.badge}</span>
            <span class="badge-tag quality">-${product.discount}% OFF</span>
          </div>

          <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" title="Save fit" data-wishlist="${product.id}">
            <i data-lucide="heart"></i>
          </button>

          <button class="quick-view-trigger" data-quickview="${product.id}">
            <i data-lucide="eye"></i> Quick View
          </button>
        </div>

        <div class="product-info">
          <div class="product-meta-row">
            <span class="product-gsm">${product.gsm}</span>
            <span class="product-rating">
              <i data-lucide="star"></i> ${product.rating} (${product.reviews})
            </span>
          </div>

          <h3 class="product-title">${product.title}</h3>
          <p class="product-desc">${product.description}</p>

          <div class="size-selector-compact" data-card-sizes="${product.id}">
            ${sizeButtons}
          </div>

          <div class="product-card-bottom">
            <div class="card-pricing">
              <span class="card-curr-price">${formatINR(product.price)}</span>
              <span class="card-orig-price">${formatINR(product.origPrice)}</span>
            </div>

            <!-- ADD TO BAG: Triggers the Quick Place Order Screen Modal! -->
            <button class="add-cart-action-btn" data-add-cart="${product.id}" title="Order this fit">
              <i data-lucide="shopping-bag"></i> Add to Bag
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
  attachCardEvents();
}

function attachCardEvents() {
  document.querySelectorAll('.size-selector-compact').forEach(selector => {
    selector.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selector.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // When clicking "Add to Bag": Add directly to cart without interrupting shopping!
  document.querySelectorAll('[data-add-cart]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const productId = parseInt(btn.dataset.addCart, 10);
      const product = PRODUCTS.find(p => p.id === productId);
      const activeSizeBtn = card.querySelector('.size-btn.active');
      const chosenSize = activeSizeBtn ? activeSizeBtn.dataset.size : product.sizes[0];

      if (product) {
        // 1. Add to reactive cart state
        state.addToCart(product, chosenSize);

        // 2. Button state visual feedback
        const origHtml = btn.innerHTML;
        btn.innerHTML = `<i data-lucide="check"></i> Added!`;
        btn.classList.add('added');
        if (window.lucide) lucide.createIcons();

        // 3. Bounce cart badge
        document.querySelectorAll('.cart-count-badge').forEach(badge => {
          badge.classList.remove('bounce');
          void badge.offsetWidth;
          badge.classList.add('bounce');
        });

        setTimeout(() => {
          btn.innerHTML = origHtml;
          btn.classList.remove('added');
          if (window.lucide) lucide.createIcons();
        }, 1300);

        showToast(`Added ${product.title} (Size: ${chosenSize}) to Bag! 🛍️`, 'shopping-bag');
      }
    });
  });

  document.querySelectorAll('[data-wishlist]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(btn.dataset.wishlist, 10);
      state.toggleWishlist(productId);
    });
  });

  document.querySelectorAll('[data-quickview]').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.quickview, 10);
      openQuickView(productId);
    });
  });

  // Hero Quick Add single product
  const heroBtn = document.querySelector('.quick-add-hero');
  if (heroBtn) {
    heroBtn.onclick = () => {
      const p = PRODUCTS.find(item => item.id === 1);
      if (p) openOrderModal(p, 'L');
    };
  }

  // Hero Add 3-Piece Streetwear Combo to Bag in 1-Click
  const heroComboBtn = document.getElementById('addAllHeroComboBtn');
  if (heroComboBtn) {
    heroComboBtn.onclick = () => {
      const jersey = PRODUCTS.find(p => p.id === 11); // Retro Football Jersey
      const cargo = PRODUCTS.find(p => p.id === 3);   // Tactical Parachute Cargoes
      const tee = PRODUCTS.find(p => p.id === 2);     // Cyber-Tokyo Graphic Tee

      if (jersey) state.addToCart(jersey, 'L');
      if (cargo) state.addToCart(cargo, '32');
      if (tee) state.addToCart(tee, 'L');

      // Bounce badge
      document.querySelectorAll('.cart-count-badge').forEach(badge => {
        badge.classList.remove('bounce');
        void badge.offsetWidth;
        badge.classList.add('bounce');
      });

      showToast('🔥 Added 3-Piece Streetwear Combo to Bag (Jersey + Cargoes + Tee)!', 'sparkles');

      // Open cart drawer so they can inspect or checkout
      const cartOverlay = document.getElementById('cartDrawerOverlay');
      if (cartOverlay) cartOverlay.classList.add('active');
      renderCart();
    };
  }
}

// =================================================================
// 12. QUICK VIEW MODAL
// =================================================================
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quickViewModal');
  const container = document.getElementById('quickViewContent');

  container.innerHTML = `
    <div class="qv-img-box">
      <img src="${product.image}" alt="${product.title}">
    </div>
    <div class="qv-details">
      <span class="neon-chip">${product.gsm}</span>
      <h2 class="qv-title">${product.title}</h2>
      
      <div class="price-row">
        <span class="curr-price">${formatINR(product.price)}</span>
        <span class="orig-price">${formatINR(product.origPrice)}</span>
        <span class="savings">Save ${formatINR(product.origPrice - product.price)} (-${product.discount}%)</span>
      </div>

      <p class="product-desc" style="-webkit-line-clamp: unset;">${product.description}</p>

      <ul class="qv-specs-list">
        ${product.specs.map(s => `<li><i data-lucide="check-circle-2"></i> ${s}</li>`).join('')}
      </ul>

      <div style="margin: 1.25rem 0;">
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 0.5rem;">Select Size:</span>
        <div class="size-selector-compact" id="qvSizeSelector">
          ${product.sizes.map((sz, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" data-size="${sz}">${sz}</button>`).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 0.75rem; margin-top: auto;">
        <button class="btn btn-glass btn-lg" id="qvAddBagBtn" style="flex: 1;">
          <i data-lucide="shopping-bag"></i> Add to Bag
        </button>
        <button class="btn btn-primary btn-lg" id="qvAddToCartBtn" style="flex: 1.2;">
          <i data-lucide="package-check"></i> Place Order Now
        </button>
      </div>
    </div>
  `;

  modal.style.display = 'flex';
  modal.classList.add('active');
  if (window.lucide) lucide.createIcons();

  const qvSizes = container.querySelectorAll('#qvSizeSelector .size-btn');
  qvSizes.forEach(b => {
    b.addEventListener('click', () => {
      qvSizes.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  const getQvSize = () => {
    const activeSize = container.querySelector('#qvSizeSelector .size-btn.active');
    return activeSize ? activeSize.dataset.size : product.sizes[0];
  };

  document.getElementById('qvAddBagBtn').addEventListener('click', () => {
    const sz = getQvSize();
    state.addToCart(product, sz);
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
    showToast(`Added ${product.title} (${sz}) to Bag! 🛍️`, 'shopping-bag');
  });

  document.getElementById('qvAddToCartBtn').addEventListener('click', () => {
    const sz = getQvSize();
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
    openOrderModal(product, sz);
  });

  const closeBtn = document.getElementById('closeQuickViewBtn');
  closeBtn.onclick = () => {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
  };

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      setTimeout(() => { modal.style.display = 'none'; }, 200);
    }
  };
}

// =================================================================
// 13. CART DRAWER & CHECKOUT ENGINE
// =================================================================
function initCartDrawer() {
  const cartOverlay = document.getElementById('cartDrawerOverlay');
  const openCartBtn = document.getElementById('openCartBtn');
  const openMobileCartBtn = document.getElementById('openMobileCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const startShoppingBtn = document.getElementById('startShoppingBtn');
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const cartCouponInput = document.getElementById('cartCouponInput');
  const removeCouponBtn = document.getElementById('removeCouponBtn');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const openDrawer = () => {
    cartOverlay.classList.add('active');
    renderCart();
  };

  const closeDrawer = () => {
    cartOverlay.classList.remove('active');
  };

  if (openCartBtn) openCartBtn.addEventListener('click', openDrawer);
  if (openMobileCartBtn) openMobileCartBtn.addEventListener('click', openDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeDrawer);
  if (startShoppingBtn) startShoppingBtn.addEventListener('click', closeDrawer);

  cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeDrawer();
  });

  applyCouponBtn.addEventListener('click', () => {
    const code = cartCouponInput.value.trim().toUpperCase();
    if (!code) return;

    if (COUPONS[code]) {
      state.appliedCoupon = COUPONS[code];
      cartCouponInput.value = '';
      showToast(`Coupon applied: ${COUPONS[code].label}!`, 'check-circle');
      renderCart();
    } else {
      showToast('Invalid promo code! Try VYRATEEN35 or FREEDELIVERY', 'alert-circle');
    }
  });

  removeCouponBtn.addEventListener('click', () => {
    state.appliedCoupon = null;
    showToast('Coupon removed', 'x');
    renderCart();
  });

  document.querySelectorAll('.copy-code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code;
      navigator.clipboard.writeText(code).then(() => {
        showToast(`Copied code "${code}"! Ready to use at checkout.`, 'copy');
      });
    });
  });

  checkoutBtn.addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Your bag is empty! Add fits from the home catalog.', 'alert-triangle');
      return;
    }

    // Open FULL ORDER LIST in Order Modal!
    closeDrawer();
    openOrderModal();
  });
}

function renderCart() {
  const cartItemsList = document.getElementById('cartItemsList');
  const emptyCartView = document.getElementById('emptyCartView');
  const cartFooter = document.getElementById('cartFooter');
  const cartCountEl = document.getElementById('cartCount');
  const mobileCartCountEl = document.getElementById('mobileCartCount');
  const cartDrawerCountEl = document.getElementById('cartDrawerCount');
  const cartTotalPreview = document.getElementById('cartTotalPreview');
  const subtotalDisplay = document.getElementById('subtotalDisplay');
  const discountDisplay = document.getElementById('discountDisplay');
  const discountLine = document.getElementById('discountLine');
  const shippingDisplay = document.getElementById('shippingDisplay');
  const finalTotalDisplay = document.getElementById('finalTotalDisplay');
  const shippingProgressFill = document.getElementById('shippingProgressFill');
  const shippingThresholdMsg = document.getElementById('shippingThresholdMsg');
  const couponAppliedBadge = document.getElementById('couponAppliedBadge');
  const appliedCodeName = document.getElementById('appliedCodeName');

  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const rawSubtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (cartCountEl) cartCountEl.textContent = totalItems;
  if (mobileCartCountEl) mobileCartCountEl.textContent = totalItems;
  if (cartDrawerCountEl) cartDrawerCountEl.textContent = totalItems;
  if (cartTotalPreview) cartTotalPreview.textContent = formatINR(rawSubtotal);

  const FREE_SHIPPING_THRESHOLD = 999;
  const { subtotal, shippingCost: baseShipping, discount: discountAmount, finalTotal, couponApplied } = calculateOrderTotals(rawSubtotal);
  let shippingCost = baseShipping;

  if (state.appliedCoupon && couponApplied) {
    if (couponAppliedBadge) {
      couponAppliedBadge.style.display = 'flex';
      appliedCodeName.textContent = state.appliedCoupon.label;
    }
  } else {
    if (couponAppliedBadge) couponAppliedBadge.style.display = 'none';
  }

  if (shippingProgressFill && shippingThresholdMsg) {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      shippingProgressFill.style.width = '100%';
      shippingThresholdMsg.innerHTML = `🎉 <strong>Congrats!</strong> You unlocked FREE Express Delivery!`;
      shippingCost = 0;
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      const percent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
      shippingProgressFill.style.width = `${percent}%`;
      shippingThresholdMsg.innerHTML = `Add <strong>₹${remaining}</strong> more for <strong>FREE Express Shipping!</strong>`;
    }
  }

  if (subtotalDisplay) subtotalDisplay.textContent = formatINR(subtotal);
  if (shippingDisplay) shippingDisplay.textContent = shippingCost === 0 ? 'FREE' : formatINR(shippingCost);
  if (discountDisplay) discountDisplay.textContent = `-${formatINR(discountAmount)}`;
  if (discountLine) discountLine.style.display = discountAmount > 0 ? 'flex' : 'none';
  if (finalTotalDisplay) finalTotalDisplay.textContent = formatINR(finalTotal);
  const cartDrawerCheckoutTotal = document.getElementById('cartDrawerCheckoutTotal');
  if (cartDrawerCheckoutTotal) cartDrawerCheckoutTotal.textContent = formatINR(finalTotal);

  if (state.cart.length === 0) {
    cartItemsList.style.display = 'none';
    cartFooter.style.display = 'none';
    emptyCartView.style.display = 'flex';
    return;
  }

  cartItemsList.style.display = 'flex';
  cartFooter.style.display = 'block';
  emptyCartView.style.display = 'none';

  cartItemsList.innerHTML = state.cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" class="cart-item-thumb">
      <div class="cart-item-info">
        <h4 class="ci-title">${item.title}</h4>
        <span class="ci-size">Size: <strong>${item.size}</strong></span>
        <div class="ci-bottom">
          <span class="ci-price">${formatINR(item.price * item.qty)}</span>
          <div class="qty-control">
            <button class="qty-btn" data-qty-dec="${index}">-</button>
            <span class="qty-number">${item.qty}</span>
            <button class="qty-btn" data-qty-inc="${index}">+</button>
          </div>
          <button class="cart-item-remove" data-remove="${index}" title="Remove item">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();

  cartItemsList.querySelectorAll('[data-qty-dec]').forEach(btn => {
    btn.onclick = () => state.updateQty(parseInt(btn.dataset.qtyDec, 10), -1);
  });
  cartItemsList.querySelectorAll('[data-qty-inc]').forEach(btn => {
    btn.onclick = () => state.updateQty(parseInt(btn.dataset.qtyInc, 10), 1);
  });
  cartItemsList.querySelectorAll('[data-remove]').forEach(btn => {
    btn.onclick = () => state.removeItem(parseInt(btn.dataset.remove, 10));
  });
}

// =================================================================
// 14. LIVE ORDER TRACKER VIEW
// =================================================================
function initTracker() {
  const form = document.getElementById('trackerForm');
  const input = document.getElementById('trackingCodeInput');
  const sampleButtons = document.querySelectorAll('.sample-id-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = input.value.trim().toUpperCase();
    const found = findTrackingOrder(code);

    if (found) {
      state.activeTrackingOrder = found;
      renderTrackerResult(found);
      showToast(`Tracking details loaded for ${found.orderId}`, 'check-circle');
    } else {
      showToast(`Order ${code} not found. Try sample IDs below!`, 'alert-circle');
    }
  });

  sampleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const found = findTrackingOrder(id);
      if (found) {
        input.value = found.orderId;
        state.activeTrackingOrder = found;
        renderTrackerResult(found);
      }
    });
  });

  renderTrackerResult(state.activeTrackingOrder);
}

function renderTrackerResult(order) {
  const resultBox = document.getElementById('trackerResultBox');
  if (!resultBox || !order) return;

  const steps = [
    { label: 'Order Confirmed', time: '11:20 AM' },
    { label: 'Quality Verified', time: '12:05 PM' },
    { label: 'Packed with Stickers', time: '1:15 PM' },
    { label: 'BlueDart Dispatched', time: '2:30 PM' },
    { label: 'Out for Delivery', time: 'ETA 5:30 PM' }
  ];

  const progressPercent = (order.step / (steps.length - 1)) * 100;

  const stepsHtml = steps.map((s, idx) => {
    let statusClass = '';
    if (idx < order.step) statusClass = 'completed';
    else if (idx === order.step) statusClass = 'active';

    const icon = idx < order.step ? 'check' : (idx === order.step ? 'truck' : 'clock');

    return `
      <div class="step-node ${statusClass}">
        <div class="step-circle">
          <i data-lucide="${icon}"></i>
        </div>
        <span class="step-title">${s.label}</span>
        <span class="step-time">${s.time}</span>
      </div>
    `;
  }).join('');

  const itemsHtml = order.items.map(item => `
    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
      <span>${item.qty}x <strong>${item.title}</strong> (Size ${item.size})</span>
      <span style="font-family: var(--font-mono); color: #09090b; font-weight: 800;">${formatINR(item.price)}</span>
    </div>
  `).join('');

  resultBox.innerHTML = `
    <div class="tracker-status-header">
      <div>
        <span class="order-badge-pill">${order.orderId}</span>
        <span class="neon-chip" style="margin-left: 0.4rem;">${order.paymentMethod || 'Cash on Delivery (COD)'}</span>
        <h3 style="font-size: 1.35rem; font-weight: 800; margin-top: 0.5rem; color: #09090b;">${order.status}</h3>
      </div>
      <div class="eta-box">
        <span class="eta-title">DELIVERY ESTIMATE</span>
        <span class="eta-time">${order.eta}</span>
      </div>
    </div>

    <div class="stepper-timeline">
      <div class="stepper-progress-line" style="width: calc(${progressPercent}% - 40px);"></div>
      ${stepsHtml}
    </div>

    <div class="tracking-meta-grid">
      <div class="meta-col">
        <span class="meta-label">Courier Partner</span>
        <span class="meta-val">${order.carrier}</span>
      </div>
      <div class="meta-col">
        <span class="meta-label">Destination</span>
        <span class="meta-val">${order.address}</span>
      </div>
      <div class="meta-col">
        <span class="meta-label">Total Value</span>
        <span class="meta-val" style="color: #09090b;">${order.total}</span>
      </div>
    </div>

    <div style="margin-top: 1.5rem; background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
      <h4 style="font-size: 0.85rem; font-weight: 800; color: var(--text-muted); margin-bottom: 0.75rem; text-transform: uppercase;">Parcel Manifest</h4>
      ${itemsHtml}
    </div>

    <div class="tracker-action-row">
      <button type="button" class="btn btn-glass btn-sm" id="trackerReturnBtn">
        <i data-lucide="rotate-ccw"></i> 7-Day Return / Size Exchange
      </button>
      <button type="button" class="btn btn-primary btn-sm" id="trackerFeedbackBtn">
        <i data-lucide="star"></i> Give Order Feedback (+50 Coins)
      </button>
    </div>
  `;

  if (window.lucide) lucide.createIcons();

  const returnBtn = document.getElementById('trackerReturnBtn');
  if (returnBtn) {
    returnBtn.addEventListener('click', () => openReturnPolicyModal(order.orderId));
  }
  const fbBtn = document.getElementById('trackerFeedbackBtn');
  if (fbBtn) {
    fbBtn.addEventListener('click', () => openFeedbackModal());
  }
}

// =================================================================
// 15. USER PROFILE, CUSTOMIZATION & AURA POINTS TABS
// =================================================================
function renderProfileCard() {
  const p = state.profile;
  const avatarImg = document.getElementById('profileAvatarImg');
  const nameEl = document.getElementById('profileNameDisplay');
  const emailEl = document.getElementById('profileEmailDisplay');
  const handleEl = document.getElementById('profileHandleDisplay');
  const sizeEl = document.getElementById('profileSizeSummary');
  const coinsEl = document.getElementById('profileCoinsCount');
  const ordersEl = document.getElementById('profileOrdersCount');
  const tabOrdersEl = document.getElementById('profileTabOrdersCount');

  if (avatarImg && p.avatar) avatarImg.src = p.avatar;
  if (nameEl) nameEl.textContent = p.name || 'VYRA Member';
  if (emailEl) emailEl.textContent = p.email || 'Add your E-mail ID';
  if (handleEl) handleEl.textContent = `${p.handle || '@vyra_teen'} • ${p.campus || 'India'}`;
  if (sizeEl) sizeEl.textContent = `Preferred Fit: Size ${p.size || 'L'} • Waist ${p.waist || '32'}`;
  if (coinsEl) coinsEl.textContent = (p.coins || 0).toLocaleString('en-IN');
  if (ordersEl) ordersEl.textContent = state.orders.length;
  if (tabOrdersEl) tabOrdersEl.textContent = state.orders.length;
}

let activeProfileTab = 'orders';

function initProfile() {
  const tabs = document.querySelectorAll('.p-tab');
  const container = document.getElementById('pTabContent');
  const customizeBtn = document.getElementById('openCustomizeProfileBtn');

  function activateProfileTab(tabType) {
    activeProfileTab = tabType;
    tabs.forEach(t => t.classList.toggle('active', t.dataset.ptab === tabType));
    renderProfileTab(tabType);
  }

  function renderProfileTab(tabType) {
    if (!container) return;

    if (tabType === 'orders') {
      if (state.orders.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); padding: 1.5rem 0;">No orders yet. Explore fits and order with Cash on Delivery (COD)!</p>`;
      } else {
        container.innerHTML = state.orders.map(order => {
          const isDelivered = order.step >= 4 || (order.status || '').toLowerCase().includes('delivered');
          const statusClass = isDelivered ? 'delivered' : 'transit';
          const statusText = isDelivered ? '✓ Delivered' : `⚡ ${order.status.split('•')[0].trim()}`;
          const thumbsHtml = (order.items || []).slice(0, 3).map(it => {
            const img = it.image || (PRODUCTS.find(x => x.title === it.title) || {}).image || PRODUCTS[0].image;
            return `<img src="${img}" class="oh-thumb" alt="${it.title}">`;
          }).join('');
          const itemSummary = (order.items || []).map(it => `${it.qty}x ${it.title} (${it.size})`).join(', ');

          return `
            <div class="order-history-card">
              <div class="oh-header">
                <div>
                  <span class="oh-id">${order.orderId}</span>
                  <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">${order.date} • ${order.paymentMethod || 'Cash on Delivery (COD)'}</p>
                </div>
                <span class="oh-status ${statusClass}">${statusText}</span>
              </div>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.65rem;">${itemSummary}</p>
              <div class="oh-items-preview" style="justify-content: space-between; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 0.65rem;">
                  ${thumbsHtml}
                  <span style="font-size: 0.85rem; color: var(--text-main); font-weight: 700;">Total: <strong style="color: #09090b;">${order.total}</strong></span>
                </div>
                <div style="display: flex; gap: 0.45rem;">
                  <button type="button" class="btn btn-glass btn-xs oh-track-btn" data-track-id="${order.orderId}">Track</button>
                  <button type="button" class="btn btn-glass btn-xs oh-return-btn" data-return-id="${order.orderId}">7-Day Return</button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        container.querySelectorAll('.oh-track-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const found = findTrackingOrder(btn.dataset.trackId);
            if (found) {
              state.activeTrackingOrder = found;
              const trackerNav = document.querySelector('[data-view="tracker"]');
              if (trackerNav) trackerNav.click();
              const input = document.getElementById('trackingCodeInput');
              if (input) input.value = found.orderId;
              renderTrackerResult(found);
            }
          });
        });

        container.querySelectorAll('.oh-return-btn').forEach(btn => {
          btn.addEventListener('click', () => openReturnPolicyModal(btn.dataset.returnId));
        });
      }
    } else if (tabType === 'customize') {
      const p = state.profile;
      const topSizes = ['S', 'M', 'L', 'XL', 'XXL'];
      const waistSizes = ['28', '30', '32', '34', '36'];

      container.innerHTML = `
        <form id="customizeProfileForm" class="profile-edit-form">
          <div class="profile-edit-header">
            <div>
              <h3>Customize Your VYRA Profile</h3>
              <p style="font-size: 0.8rem; color: var(--text-muted);">Update your Name, E-mail ID, sizes & default delivery info for 1-tap checkout.</p>
            </div>
            <span class="neon-chip">Auto-Syncs Checkout</span>
          </div>

          <div class="form-group">
            <label>Choose Your Avatar</label>
            <div class="avatar-picker-row">
              ${AVATAR_PRESETS.map((url, idx) => `
                <button type="button" class="avatar-choice-btn ${p.avatar === url ? 'active' : ''}" data-avatar-url="${url}" title="Avatar ${idx + 1}">
                  <img src="${url}" alt="Avatar option ${idx + 1}">
                </button>
              `).join('')}
            </div>
          </div>

          <div class="delivery-form-grid" style="margin-bottom: 0;">
            <div class="form-group">
              <label for="profNameInput">Full Name *</label>
              <input type="text" id="profNameInput" value="${p.name || ''}" placeholder="Enter your full name" required>
            </div>
            <div class="form-group">
              <label for="profEmailInput">E-mail ID *</label>
              <input type="email" id="profEmailInput" value="${p.email || ''}" placeholder="you@email.com" required>
            </div>
            <div class="form-group">
              <label for="profHandleInput">Username / Handle</label>
              <input type="text" id="profHandleInput" value="${p.handle || ''}" placeholder="@your_handle">
            </div>
            <div class="form-group">
              <label for="profPhoneInput">Mobile Number (10 digits)</label>
              <input type="tel" id="profPhoneInput" value="${p.phone || ''}" maxlength="10" placeholder="9876543210">
            </div>
            <div class="form-group">
              <label for="profCampusInput">School / College / City</label>
              <input type="text" id="profCampusInput" value="${p.campus || ''}" placeholder="e.g. Mumbai University / Pune">
            </div>
            <div class="form-group">
              <label for="profPincodeInput">Default 6-Digit PIN Code</label>
              <input type="text" id="profPincodeInput" value="${p.pincode || ''}" maxlength="6" placeholder="110001">
            </div>
            <div class="form-group">
              <label for="profSizeSelect">Preferred Top Size</label>
              <select id="profSizeSelect">
                ${topSizes.map(sz => `<option value="${sz}" ${p.size === sz ? 'selected' : ''}>${sz}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="profWaistSelect">Preferred Waist Size</label>
              <select id="profWaistSelect">
                ${waistSizes.map(wz => `<option value="${wz}" ${p.waist === wz ? 'selected' : ''}>${wz}</option>`).join('')}
              </select>
            </div>
            <div class="form-group full-width">
              <label for="profAddressInput">Default Delivery Address (Hostel / Home / Flat)</label>
              <input type="text" id="profAddressInput" value="${p.address || ''}" placeholder="Room/Flat No., Street, Landmark">
            </div>
          </div>

          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button type="submit" class="btn btn-primary">
              <i data-lucide="save"></i> Save Profile Changes
            </button>
            <button type="button" class="btn btn-glass" id="cancelProfileEditBtn">Cancel</button>
          </div>
        </form>
      `;

      let selectedAvatar = p.avatar || AVATAR_PRESETS[0];
      container.querySelectorAll('.avatar-choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          container.querySelectorAll('.avatar-choice-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          selectedAvatar = btn.dataset.avatarUrl;
        });
      });

      const cancelBtn = document.getElementById('cancelProfileEditBtn');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => activateProfileTab('orders'));
      }

      const form = document.getElementById('customizeProfileForm');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const newName = document.getElementById('profNameInput').value.trim();
          const newEmail = document.getElementById('profEmailInput').value.trim();
          if (!newName || !newEmail) {
            showToast('Please enter both your Name and E-mail ID.', 'alert-triangle');
            return;
          }

          let handleVal = document.getElementById('profHandleInput').value.trim();
          if (handleVal && !handleVal.startsWith('@')) handleVal = `@${handleVal}`;

          state.profile = {
            ...state.profile,
            name: newName,
            email: newEmail,
            handle: handleVal || `@${newName.toLowerCase().replace(/\s+/g, '_')}`,
            phone: document.getElementById('profPhoneInput').value.trim(),
            campus: document.getElementById('profCampusInput').value.trim() || 'India',
            pincode: document.getElementById('profPincodeInput').value.trim() || '110001',
            size: document.getElementById('profSizeSelect').value,
            waist: document.getElementById('profWaistSelect').value,
            address: document.getElementById('profAddressInput').value.trim(),
            avatar: selectedAvatar
          };

          state.saveProfile();
          renderProfileCard();
          showToast(`Profile updated for ${state.profile.name} (${state.profile.email})!`, 'check-circle');
        });
      }
    } else if (tabType === 'wishlist') {
      const wishlistProducts = PRODUCTS.filter(p => state.wishlist.has(p.id));
      if (wishlistProducts.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); padding: 1.5rem 0;">Your saved wishlist is empty! Hit the heart icon on any fit you like.</p>`;
      } else {
        container.innerHTML = `
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
            ${wishlistProducts.map(p => `
              <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 0.75rem;">
                <img src="${p.image}" style="width: 100%; height: 160px; object-fit: cover; border-radius: 6px; margin-bottom: 0.5rem;">
                <h5 style="font-size: 0.85rem; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #09090b;">${p.title}</h5>
                <span style="font-family: var(--font-mono); color: #09090b; font-size: 0.95rem; font-weight: 800;">${formatINR(p.price)}</span>
                <button class="btn btn-primary btn-block" style="padding: 0.4rem; font-size: 0.75rem; margin-top: 0.5rem;" onclick="openOrderModal(PRODUCTS.find(x => x.id === ${p.id}))">
                  Order Fit
                </button>
              </div>
            `).join('')}
          </div>
        `;
      }
    } else if (tabType === 'rewards') {
      const coins = state.profile.coins || 0;
      container.innerHTML = `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.15rem; font-weight: 800; color: #09090b; margin-bottom: 0.5rem;">Your VYRA Rewards Balance: ${coins.toLocaleString('en-IN')} Coins (Value: ${formatINR(coins / 10)})</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem;">Earn 100 coins per order and +50 coins for sharing feedback. Redeem for instant store discounts!</p>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-glass" id="redeem500Btn" style="font-size: 0.8rem;">Redeem ₹500 Coupon (1,000 Coins)</button>
            <button type="button" class="btn btn-glass" id="redeemStickerBtn" style="font-size: 0.8rem;">Claim Free Drip Sticker Pack (350 Coins)</button>
          </div>
        </div>
      `;

      const redeem500 = document.getElementById('redeem500Btn');
      if (redeem500) {
        redeem500.addEventListener('click', () => {
          if (state.profile.coins < 1000) {
            showToast('Need 1,000 Drip Coins to redeem ₹500 coupon!', 'alert-circle');
            return;
          }
          state.profile.coins -= 1000;
          state.appliedCoupon = COUPONS['VYRA500'];
          state.saveProfile();
          renderProfileCard();
          renderCart();
          renderProfileTab('rewards');
          showToast('Redeemed VYRA500 coupon! Applied to your bag.', 'sparkles');
        });
      }

      const redeemSticker = document.getElementById('redeemStickerBtn');
      if (redeemSticker) {
        redeemSticker.addEventListener('click', () => {
          if (state.profile.coins < 350) {
            showToast('Need 350 Drip Coins for the Sticker Pack!', 'alert-circle');
            return;
          }
          state.profile.coins -= 350;
          state.saveProfile();
          renderProfileCard();
          renderProfileTab('rewards');
          showToast('Free VYRA Drip Sticker Pack added to your next parcel!', 'sparkles');
        });
      }
    }

    if (window.lucide) lucide.createIcons();
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateProfileTab(tab.dataset.ptab));
  });

  if (customizeBtn) {
    customizeBtn.addEventListener('click', () => {
      activateProfileTab('customize');
      const nameField = document.getElementById('profNameInput');
      if (nameField) nameField.focus();
    });
  }

  const resetSignupBtn = document.getElementById('resetSignupBtn');
  if (resetSignupBtn) {
    resetSignupBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem('vyra_signed_up');
      } catch (err) {}
      const nameInput = document.getElementById('signupNameInput');
      const phoneInput = document.getElementById('signupPhoneInput');
      const errorMsg = document.getElementById('signupErrorMsg');
      if (nameInput) nameInput.value = '';
      if (phoneInput) phoneInput.value = '';
      if (errorMsg) errorMsg.style.display = 'none';
      openSignupPopup();
    });
  }

  // Re-render orders when switching to profile view
  document.querySelectorAll('[data-view="profile"]').forEach(btn => {
    btn.addEventListener('click', () => {
      renderProfileCard();
      renderProfileTab(activeProfileTab);
    });
  });

  renderProfileTab('orders');
}

// =================================================================
// 16. FEEDBACK MODAL & COMMUNITY REVIEWS
// =================================================================
function openFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  if (!modal) return;

  const nameInput = document.getElementById('feedbackNameInput');
  const emailInput = document.getElementById('feedbackEmailInput');
  if (nameInput && !nameInput.value) nameInput.value = state.profile.name || '';
  if (emailInput && !emailInput.value) emailInput.value = state.profile.email || '';

  renderRecentFeedbacks();
  modal.style.display = 'flex';
  modal.classList.add('active');
  if (window.lucide) lucide.createIcons();
}

function renderRecentFeedbacks() {
  const list = document.getElementById('recentFeedbackList');
  if (!list) return;

  list.innerHTML = state.feedbacks.map(fb => `
    <div class="feedback-review-item">
      <div class="feedback-review-top">
        <span class="feedback-review-author">${fb.name} <span style="font-weight: 500; color: var(--text-muted);">• ${fb.date}</span></span>
        <span class="feedback-review-stars">${'★'.repeat(fb.rating)}${'☆'.repeat(5 - fb.rating)}</span>
      </div>
      <span class="feedback-review-topic">${fb.topic}</span>
      <p class="feedback-review-msg">${fb.message}</p>
    </div>
  `).join('');
}

function initFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  const closeBtn = document.getElementById('closeFeedbackModalBtn');
  const form = document.getElementById('feedbackForm');
  const ratingLabel = document.getElementById('feedbackRatingLabel');
  let selectedRating = 5;
  let selectedTopic = 'Clothing Quality';

  const ratingTexts = {
    1: '1/5 — Needs Work',
    2: '2/5 — Okay',
    3: '3/5 — Good',
    4: '4/5 — Great Fit!',
    5: '5/5 — Fire! 🔥'
  };

  const closeModal = () => {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.querySelectorAll('[data-open-feedback]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openFeedbackModal();
    });
  });

  document.querySelectorAll('#feedbackStarsPicker .star-pick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedRating = parseInt(btn.dataset.rating, 10);
      document.querySelectorAll('#feedbackStarsPicker .star-pick-btn').forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.rating, 10) <= selectedRating);
      });
      if (ratingLabel) ratingLabel.textContent = ratingTexts[selectedRating];
    });
  });

  document.querySelectorAll('#feedbackTopicPills .topic-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#feedbackTopicPills .topic-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedTopic = pill.dataset.topic;
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('feedbackNameInput').value.trim();
      const email = document.getElementById('feedbackEmailInput').value.trim();
      const message = document.getElementById('feedbackMessageInput').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in your name, E-mail ID, and feedback!', 'alert-triangle');
        return;
      }

      state.feedbacks.unshift({
        name,
        email,
        topic: selectedTopic,
        rating: selectedRating,
        message,
        date: 'Just now'
      });
      state.saveFeedbacks();

      // Award +50 Drip Coins
      state.profile.coins = (state.profile.coins || 0) + 50;
      state.saveProfile();
      renderProfileCard();

      document.getElementById('feedbackMessageInput').value = '';
      renderRecentFeedbacks();
      showToast('Thanks for your feedback! +50 Drip Coins added to your Profile.', 'sparkles');
    });
  }
}

// =================================================================
// 17. 7-DAYS RETURN POLICY & REQUEST MODAL
// =================================================================
function openReturnPolicyModal(prefillOrderId = null) {
  const modal = document.getElementById('returnPolicyModal');
  if (!modal) return;

  const orderInput = document.getElementById('returnOrderIdInput');
  if (orderInput && prefillOrderId) {
    orderInput.value = prefillOrderId;
  } else if (orderInput && state.activeTrackingOrder) {
    orderInput.value = state.activeTrackingOrder.orderId;
  }

  modal.style.display = 'flex';
  modal.classList.add('active');
  if (window.lucide) lucide.createIcons();
}

function initReturnPolicyModal() {
  const modal = document.getElementById('returnPolicyModal');
  const closeBtn = document.getElementById('closeReturnPolicyBtn');
  const form = document.getElementById('returnRequestForm');

  const closeModal = () => {
    modal.classList.remove('active');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.querySelectorAll('[data-open-return-policy]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openReturnPolicyModal();
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = document.getElementById('returnOrderIdInput').value.trim().toUpperCase();
      const returnType = document.getElementById('returnTypeSelect').value;
      const reason = document.getElementById('returnReasonSelect').value;

      if (!orderId) {
        showToast('Please enter a valid Order ID (e.g. #VYRA-89240).', 'alert-triangle');
        return;
      }

      const ticketId = `#RET-${Math.floor(1000 + Math.random() * 9000)}`;
      state.returns.unshift({
        ticketId,
        orderId,
        returnType,
        reason,
        createdAt: new Date().toLocaleDateString('en-IN')
      });
      state.saveReturns();

      closeModal();
      const actionLabel = returnType === 'exchange' ? 'Free Size Exchange' : '7-Day Full Refund';
      showToast(`✅ ${actionLabel} scheduled (${ticketId}) for ${orderId}! Free pickup in 24 hrs.`, 'rotate-ccw');
    });
  }
}

// =================================================================
// 16. FLASH SALE UNDER ₹999 & COUNTDOWN TIMER
// =================================================================
function renderStealsUnder25() {
  const container = document.getElementById('under25Grid');
  if (!container) return;

  const under999 = PRODUCTS.filter(p => p.price <= 999);
  container.innerHTML = under999.map(p => `
    <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); overflow: hidden; padding: 0.85rem; box-shadow: var(--shadow-xs);">
      <img src="${p.image}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 6px; margin-bottom: 0.75rem;">
      <span class="neon-chip" style="font-size: 0.65rem;">${p.gsm}</span>
      <h4 style="font-size: 0.95rem; font-weight: 800; margin: 0.35rem 0; color: #09090b;">${p.title}</h4>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
        <div>
          <span style="font-family: var(--font-mono); color: #09090b; font-weight: 800; font-size: 1.1rem;">${formatINR(p.price)}</span>
          <span style="font-size: 0.75rem; text-decoration: line-through; color: var(--text-dim); margin-left: 4px;">${formatINR(p.origPrice)}</span>
        </div>
        <button class="pill-btn-sm" style="background: #09090b; color: #fff;" onclick="openOrderModal(PRODUCTS.find(x => x.id === ${p.id}))">
          Order Now
        </button>
      </div>
    </div>
  `).join('');
}

function initFlashTimer() {
  const timerEl = document.getElementById('flashTimer');
  if (!timerEl) return;

  let totalSeconds = 3 * 3600 + 47 * 60 + 19;
  setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds -= 1;
      const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
      const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
      const seconds = (totalSeconds % 60).toString().padStart(2, '0');
      timerEl.textContent = `${hours}:${minutes}:${seconds}`;
    }
  }, 1000);
}

// =================================================================
// 17. FLOATING TOAST NOTIFICATION UTILITY
// =================================================================
function showToast(message, iconName = 'bell') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2800);
}
