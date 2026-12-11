export interface BilingualText {
  en: string;
  ur: string;
}

export interface DecorationService {
  id: string;
  slug: string;
  enabled: boolean;
  title: BilingualText;
  shortDescription: BilingualText;
  fullDescription: BilingualText;
  highlights: BilingualText[];
  image: string;
  imageAlt: BilingualText;
  plannerEventType: string;
  whatsappContextKey: string;
}

export interface DecorationStyleItem {
  id: string;
  enabled: boolean;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  elements: BilingualText[];
  paletteNote: BilingualText;
  image: string;
  imageAlt: BilingualText;
  plannerStyleId: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  title: BilingualText;
  caption: BilingualText;
  image: string;
  imageAlt: BilingualText;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface DecorationPackage {
  id: string;
  name: BilingualText;
  description: BilingualText;
  inclusions: BilingualText[];
  image: string;
}

export interface ClientTestimonial {
  id: string;
  customerName: string;
  eventType: BilingualText;
  rating: number;
  review: BilingualText;
}

export interface FAQItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface BusinessConfiguration {
  businessName: string;
  businessCategory: BilingualText;
  tagline: string;
  customLogoUrl: string;
  displayPhone: string;
  whatsappNumber: string; // Digits with country code, e.g. "923001234567" (leave empty until owner provides)
  city: string;
  completeAddress: string;
  serviceAreas: string[];
  googleMapsEmbedUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  businessEmail: string;
  workingHours: string;
  yearsOfExperience: string;
  canonicalUrl: string;
  packagesConfirmed: boolean;
  packages: DecorationPackage[];
  testimonialsConfirmed: boolean;
  testimonials: ClientTestimonial[];
  processConfirmed: boolean;
  services: DecorationService[];
  styles: DecorationStyleItem[];
  portfolio: PortfolioItem[];
  beforeAfter: {
    beforeImage: string;
    afterImage: string;
    beforeLabel: BilingualText;
    afterLabel: BilingualText;
  };
  faqs: FAQItem[];
}

export const IMAGES = {
  weddingStage: '/src/assets/images/hero_pakistani_wedding_stage_1796985983320.jpg',
  mehndiStage: '/src/assets/images/hero_mehndi_stage_decor_1796985986233.jpg',
  floralReception: '/src/assets/images/hero_floral_reception_decor_1796985984840.jpg',
  venueBefore: '/src/assets/images/venue_before_empty_1796985986284.jpg',
  venueAfter: '/src/assets/images/venue_after_decorated_1796985984446.jpg',
  nikkahEntrance: '/src/assets/images/nikkah_entrance_floral_1796985987751.jpg',
} as const;

/**
 * CENTRALIZED EDITABLE BUSINESS CONFIGURATION
 * Update the owner-confirmed fields below.
 * Phone-dependent actions (WhatsApp buttons, Floating WhatsApp CTA, Call button, QR code)
 * remain hidden automatically until a valid number is supplied.
 */
export const businessConfig: BusinessConfiguration = {
  businessName: 'RS Events',
  businessCategory: {
    en: 'Event Decorator · Event Decoration · Event Styling',
    ur: 'ایونٹ ڈیکوریٹر · تقریبات کی سجاوٹ · اسٹائلنگ',
  },
  tagline: 'DECOR · DESIGN · CELEBRATIONS',
  customLogoUrl: '', // Set URL if owner supplies an original brand logo image

  // Contact & Location ([OWNER TO PROVIDE / CONFIRM])
  displayPhone: '',
  whatsappNumber: '',
  city: '',
  completeAddress: '',
  serviceAreas: [],
  googleMapsEmbedUrl: '',

  // Social & Business Details ([OWNER TO CONFIRM])
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  businessEmail: '',
  workingHours: '',
  yearsOfExperience: '',
  canonicalUrl: 'https://rsevents.example.com/',

  // Confirmed Packages (Keep false until owner supplies real inclusions)
  packagesConfirmed: false,
  packages: [
    {
      id: 'essential',
      name: { en: 'Essential Decor', ur: 'اسینشل ڈیکور' },
      description: {
        en: 'Editable package description pending owner confirmation.',
        ur: 'مالک کی تصدیق کے بعد تفصیلات شامل کی جائیں گی۔',
      },
      inclusions: [],
      image: IMAGES.nikkahEntrance,
    },
    {
      id: 'signature',
      name: { en: 'Signature Decor', ur: 'سگنیچر ڈیکور' },
      description: {
        en: 'Editable package description pending owner confirmation.',
        ur: 'مالک کی تصدیق کے بعد تفصیلات شامل کی جائیں گی۔',
      },
      inclusions: [],
      image: IMAGES.floralReception,
    },
    {
      id: 'royal',
      name: { en: 'Royal Decor', ur: 'رائل ڈیکور' },
      description: {
        en: 'Editable package description pending owner confirmation.',
        ur: 'مالک کی تصدیق کے بعد تفصیلات شامل کی جائیں گی۔',
      },
      inclusions: [],
      image: IMAGES.weddingStage,
    },
  ],

  // Confirmed Client Testimonials (Keep false & empty until genuine reviews are provided)
  testimonialsConfirmed: false,
  testimonials: [],

  // Decoration Process Visibility
  processConfirmed: true,

  // Proposed Editable Service Categories (1–15)
  services: [
    {
      id: 'wedding-stage',
      slug: 'wedding-stage-decoration',
      enabled: true,
      title: { en: 'Wedding Stage Decoration', ur: 'شادی اسٹیج کی سجاوٹ' },
      shortDescription: {
        en: 'Grand architectural backdrops, layered florals, and bespoke stage seating tailored to your celebration.',
        ur: 'شادی کی تقریب کے لیے شاندار اسٹیج، پھولوں کی آرائش اور دیدہ زیب بیک ڈراپ۔',
      },
      fullDescription: {
        en: 'Custom-styled wedding stages designed around your hall architecture, color palette, and seating preferences with balanced floral framing and warm ambient lighting.',
        ur: 'آپ کے ہال کے ماحول اور پسندیدہ رنگوں کے مطابق اسٹیج ڈیزائن، تازہ پھولوں کے فریم اور نرم روشنیوں کا خوبصورت امتزاج۔',
      },
      highlights: [
        { en: 'Custom stage backdrop & floral framing', ur: 'منفرد بیک ڈراپ اور پھولوں کا فریم' },
        { en: 'Curated couple seating & aisle detailing', ur: 'خوبصورت نشست اور راہداری کی آرائش' },
        { en: 'Coordinated warm lighting design', ur: 'متوازن اور دلکش لائٹنگ ڈیزائن' },
      ],
      image: IMAGES.weddingStage,
      imageAlt: {
        en: 'Luxury ivory and gold Pakistani wedding stage decoration styling concept',
        ur: 'شادی کے اسٹیج کی سفید اور سنہری پھولوں والی سجاوٹ کا تصور',
      },
      plannerEventType: 'Wedding',
      whatsappContextKey: 'wedding-stage',
    },
    {
      id: 'mehndi',
      slug: 'mehndi-decoration',
      enabled: true,
      title: { en: 'Mehndi Decoration', ur: 'مہندی کی سجاوٹ' },
      shortDescription: {
        en: 'Artisanal floral garlands, brass lanterns, and warm festive lounge seating for joyful Mehndi evenings.',
        ur: 'مہندی کی شام کے لیے روایتی پھولوں کی لڑیاں، فانوس اور آرام دہ نشستوں کی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Thoughtfully composed Mehndi environments featuring suspended floral strands, warm lantern glow, textured cushions, and inviting stage backdrops.',
        ur: 'پھولوں کی لڑیوں، پیتل کے فانوسوں اور روایتی کشن سیٹنگ کے ساتھ مہندی کی تقریب کے لیے پُروقار اور خوشگوار ماحول۔',
      },
      highlights: [
        { en: 'Suspended jasmine & marigold garlands', ur: 'موتیا اور گیندے کے پھولوں کی لڑیاں' },
        { en: 'Brass lanterns & warm fairy lighting', ur: 'فانوس اور نرم سنہری روشنیاں' },
        { en: 'Traditional bolster & lounge arrangements', ur: 'روایتی گاؤ تکیہ اور نشست کا انتظام' },
      ],
      image: IMAGES.mehndiStage,
      imageAlt: {
        en: 'Pakistani Mehndi stage decoration concept with brass lanterns and floral garlands',
        ur: 'مہندی کے اسٹیج پر پھولوں اور فانوس کی سجاوٹ کا تصور',
      },
      plannerEventType: 'Mehndi',
      whatsappContextKey: 'mehndi',
    },
    {
      id: 'mayun',
      slug: 'mayun-decoration',
      enabled: true,
      title: { en: 'Mayun Decoration', ur: 'مایوں کی سجاوٹ' },
      shortDescription: {
        en: 'Intimate marigold and jasmine backdrops crafted for warm daytime and evening Mayun traditions.',
        ur: 'مایوں کی رسم کے لیے روایتی پھولوں اور نرم کپڑوں کی دلکش سجاوٹ۔',
      },
      fullDescription: {
        en: 'Charming Mayun setups blending natural florals, delicate drapery, and intimate low seating suitable for both home courtyards and marquee spaces.',
        ur: 'گھر کے صحن یا ہال میں مایوں کی تقریب کے لیے قدرتی پھولوں، ہلکے پردوں اور روایتی نشست کا خوبصورت انتظام۔',
      },
      highlights: [
        { en: 'Fresh floral swings & backdrop panels', ur: 'پھولوں کا جھولا اور آرائشی پینل' },
        { en: 'Warm sunlit or candlelit styling', ur: 'قدرتی روشنی اور موم بتیوں کی سجاوٹ' },
        { en: 'Suitable for home or intimate venues', ur: 'گھر اور چھوٹی تقریبات کے لیے موزوں' },
      ],
      image: IMAGES.mehndiStage,
      imageAlt: {
        en: 'Traditional Mayun floral backdrop and seating decoration concept',
        ur: 'مایوں کی تقریب کے لیے پھولوں کی سجاوٹ کا تصور',
      },
      plannerEventType: 'Mayun',
      whatsappContextKey: 'mayun',
    },
    {
      id: 'nikkah',
      slug: 'nikkah-decoration',
      enabled: true,
      title: { en: 'Nikkah Decoration', ur: 'نکاح کی سجاوٹ' },
      shortDescription: {
        en: 'Serene ivory draping, delicate floral arches, and graceful separation partitions for Nikkah ceremonies.',
        ur: 'نکاح کی بابرکت تقریب کے لیے سفید پھولوں، نفیس پردوں اور پُرسکون محراب کی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Graceful Nikkah styling focused on purity and calm—featuring soft chiffon curtains, white roses, jasmine strands, and refined ceremonial seating.',
        ur: 'نکاح کے لیے سفید گلابوں، موتیا کی لڑیوں اور شفاف پردوں پر مشتمل نفیس اور پُرسکون سجاوٹ۔',
      },
      highlights: [
        { en: 'Sheer ivory chiffon & floral partitions', ur: 'شفاف سفید پردے اور پھولوں کی آڑ' },
        { en: 'White floral arches & brass accents', ur: 'سفید پھولوں کی محراب اور سنہری لمس' },
        { en: 'Graceful ceremony seating setup', ur: 'تقریبِ نکاح کے لیے پُروقار نشست' },
      ],
      image: IMAGES.nikkahEntrance,
      imageAlt: {
        en: 'Ivory floral archway and chiffon curtains for a Nikkah ceremony concept',
        ur: 'نکاح کی تقریب کے لیے سفید پھولوں اور پردوں کی سجاوٹ',
      },
      plannerEventType: 'Nikkah',
      whatsappContextKey: 'nikkah',
    },
    {
      id: 'barat',
      slug: 'barat-stage-decoration',
      enabled: true,
      title: { en: 'Barat Stage Decoration', ur: 'بارات اسٹیج کی سجاوٹ' },
      shortDescription: {
        en: 'Statement Barat stages with grand arches, chandeliers, and dramatic walkway framing.',
        ur: 'بارات کے لیے شاہانہ محرابوں، فانوس اور دلکش واک وے کے ساتھ اسٹیج کی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Regal Barat stage compositions crafted to anchor grand wedding halls with rich floral density, metallic architectural frames, and glowing aisle walkways.',
        ur: 'بارات کی تقریب کے لیے عظیم الشان اسٹیج، بھرپور پھولوں کی ترتیب اور روشن راہداری کا پُروقار ڈیزائن۔',
      },
      highlights: [
        { en: 'Regal arched stage architecture', ur: 'شاہانہ محراب دار اسٹیج ڈیزائن' },
        { en: 'Statement aisle runners & candle stands', ur: 'روشن واک وے اور شمع دان' },
        { en: 'Chandelier & ambient spotlight harmony', ur: 'فانوس اور روشنیوں کا متوازن امتزاج' },
      ],
      image: IMAGES.weddingStage,
      imageAlt: {
        en: 'Grand Pakistani Barat stage decoration concept with chandeliers and floral arches',
        ur: 'بارات کے اسٹیج کی شاہانہ سجاوٹ کا تصور',
      },
      plannerEventType: 'Barat',
      whatsappContextKey: 'barat',
    },
    {
      id: 'walima',
      slug: 'walima-decoration',
      enabled: true,
      title: { en: 'Walima Decoration', ur: 'ولیمہ کی سجاوٹ' },
      shortDescription: {
        en: 'Refined champagne, ivory, and crystal reception styling for a timeless Walima gathering.',
        ur: 'ولیمہ کی تقریب کے لیے سفید، آئیوری اور کرسٹل کے نفیس امتزاج پر مبنی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Soft, sophisticated Walima decor featuring cascading orchids, ivory garden roses, crystal accents, and cohesive dining table styling.',
        ur: 'ولیمہ کے استقبالیہ کے لیے آرکڈ اور گلاب کے پھولوں، شمع دانوں اور نفیس میز آرائش کا دلکش انتظام۔',
      },
      highlights: [
        { en: 'Ivory & champagne floral palettes', ur: 'آئیوری اور شیمپین رنگوں کے پھول' },
        { en: 'Coordinated dining & stage styling', ur: 'اسٹیج اور کھانے کی میزوں کی ہم آہنگ سجاوٹ' },
        { en: 'Soft romantic chandelier ambiance', ur: 'نرم اور پُروقار روشنیوں کا ماحول' },
      ],
      image: IMAGES.floralReception,
      imageAlt: {
        en: 'Sophisticated Walima reception table and candelabra floral decoration concept',
        ur: 'ولیمہ استقبالیہ کی میزوں اور پھولوں کی سجاوٹ کا تصور',
      },
      plannerEventType: 'Walima',
      whatsappContextKey: 'walima',
    },
    {
      id: 'engagement',
      slug: 'engagement-decoration',
      enabled: true,
      title: { en: 'Engagement Decoration', ur: 'منگنی کی سجاوٹ' },
      shortDescription: {
        en: 'Romantic floral backdrops and intimate focal stages designed for engagement milestones.',
        ur: 'منگنی کی تقریب کے لیے رومانوی پھولوں کے بیک ڈراپ اور نفیس اسٹیج کی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Bespoke engagement settings pairing sculptural floral arches, delicate drapery, and warm accent lighting for memorable family portraits.',
        ur: 'منگنی کی یادگار تقریب کے لیے خوبصورت محرابوں، نرم پردوں اور دلکش روشنیوں کی آرائش۔',
      },
      highlights: [
        { en: 'Sculptural floral ring backdrops', ur: 'پھولوں کا خوبصورت بیک ڈراپ' },
        { en: 'Intimate lounge or couple seating', ur: 'جوڑے کے لیے نفیس نشست' },
        { en: 'Custom color palette matching', ur: 'لباس اور تھیم کے مطابق رنگوں کا انتخاب' },
      ],
      image: IMAGES.nikkahEntrance,
      imageAlt: {
        en: 'Elegant engagement ceremony floral arch and candlelit walkway concept',
        ur: 'منگنی کی تقریب کے لیے پھولوں اور موم بتیوں کی سجاوٹ',
      },
      plannerEventType: 'Engagement',
      whatsappContextKey: 'engagement',
    },
    {
      id: 'birthday',
      slug: 'birthday-decoration',
      enabled: true,
      title: { en: 'Birthday Decoration', ur: 'سالگرہ کی سجاوٹ' },
      shortDescription: {
        en: 'Refined thematic backdrops, dessert table styling, and floral accents for milestone birthdays.',
        ur: 'سالگرہ کی تقریب کے لیے خوبصورت بیک ڈراپ، کیک ٹیبل اسٹائلنگ اور پھولوں کی آرائش۔',
      },
      fullDescription: {
        en: 'Elevated birthday decoration featuring tailored backdrop panels, warm lighting, styled dessert tables, and custom color themes.',
        ur: 'سالگرہ کے موقع پر خاص تھیم کے مطابق بیک ڈراپ، کیک ٹیبل کی سجاوٹ اور دلکش لائٹنگ۔',
      },
      highlights: [
        { en: 'Custom backdrop & cake table styling', ur: 'منفرد بیک ڈراپ اور کیک ٹیبل آرائش' },
        { en: 'Curated balloon or floral accents', ur: 'پھولوں یا نفیس غباروں کا امتزاج' },
        { en: 'Indoor & garden celebration setups', ur: 'اندرونی ہال اور لان کے لیے موزوں' },
      ],
      image: IMAGES.floralReception,
      imageAlt: {
        en: 'Refined birthday celebration table and floral styling concept',
        ur: 'سالگرہ کی تقریب کے لیے میز اور پھولوں کی سجاوٹ',
      },
      plannerEventType: 'Birthday',
      whatsappContextKey: 'birthday',
    },
    {
      id: 'bridal-shower',
      slug: 'bridal-shower-decoration',
      enabled: true,
      title: { en: 'Bridal Shower Decoration', ur: 'برائیڈل شاور کی سجاوٹ' },
      shortDescription: {
        en: 'Soft botanical tablescapes, photo corners, and feminine floral styling for bridal showers.',
        ur: 'برائیڈل شاور کے لیے پھولوں کی میز آرائش، فوٹو کارنر اور نرم رنگوں کی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Intimate bridal shower styling with delicate floral arrangements, textured linens, personalized signage frames, and sunlit photo backdrops.',
        ur: 'دلہن کی خوشی میں سجائی گئی تقریب کے لیے نازک پھولوں، نفیس ٹیبل سیٹنگ اور خوبصورت فوٹو کارنر کی آرائش۔',
      },
      highlights: [
        { en: 'Curated high-tea table styling', ur: 'ہائی ٹی اور میز کی خوبصورت آرائش' },
        { en: 'Dedicated portrait backdrop frame', ur: 'تصاویر کے لیے خاص آرائشی گوشہ' },
        { en: 'Soft ivory & blush floral touches', ur: 'نرم رنگوں کے تازہ پھول' },
      ],
      image: IMAGES.nikkahEntrance,
      imageAlt: {
        en: 'Soft floral bridal shower backdrop and linen draping concept',
        ur: 'برائیڈل شاور کی پھولوں اور پردوں والی سجاوٹ',
      },
      plannerEventType: 'Bridal Shower',
      whatsappContextKey: 'bridal-shower',
    },
    {
      id: 'baby-shower',
      slug: 'baby-shower-decoration',
      enabled: true,
      title: { en: 'Baby Shower Decoration', ur: 'بے بی شاور کی سجاوٹ' },
      shortDescription: {
        en: 'Gentle, tasteful celebration backdrops and welcoming table styling for baby showers.',
        ur: 'بے بی شاور کی تقریب کے لیے نرم رنگوں کا بیک ڈراپ اور پُرمسرت میز آرائش۔',
      },
      fullDescription: {
        en: 'Warm, understated baby shower decoration tailored with soft pastel or ivory palettes, floral accents, and cozy seating zones.',
        ur: 'نرم اور نفیس رنگوں، پھولوں اور آرام دہ سیٹنگ کے ساتھ بے بی شاور کے لیے دلکش سجاوٹ۔',
      },
      highlights: [
        { en: 'Soft neutral or pastel backdrop themes', ur: 'نرم اور ہلکے رنگوں کے بیک ڈراپ' },
        { en: 'Gift & dessert table presentation', ur: 'تحائف اور میٹھے کی میز کی آرائش' },
        { en: 'Tasteful floral & drapery styling', ur: 'پھولوں اور کپڑوں کی نفیس ترتیب' },
      ],
      image: IMAGES.floralReception,
      imageAlt: {
        en: 'Warm ivory and floral table decoration concept for a baby shower',
        ur: 'بے بی شاور کے لیے میز اور پھولوں کی نفیس سجاوٹ',
      },
      plannerEventType: 'Baby Shower',
      whatsappContextKey: 'baby-shower',
    },
    {
      id: 'floral-decoration',
      slug: 'floral-decoration',
      enabled: true,
      title: { en: 'Floral Decoration', ur: 'پھولوں کی خصوصی سجاوٹ' },
      shortDescription: {
        en: 'Bespoke floral installations, cascading stage arches, and sculpted centerpieces.',
        ur: 'تقریبات کے لیے تازہ پھولوں کی محرابیں، سینٹر پیس اور خصوصی فلورل انسٹالیشن۔',
      },
      fullDescription: {
        en: 'Architectural floral styling using thoughtfully arranged blooms, foliage, and candle accents to bring natural texture and fragrance to your venue.',
        ur: 'تازہ پھولوں اور ہریالی کے خوبصورت امتزاج سے اسٹیج، ستونوں اور میزوں کی دیدہ زیب آرائش۔',
      },
      highlights: [
        { en: 'Overhead floral canopies & runners', ur: 'پھولوں کی چھت اور لٹکتی لڑیاں' },
        { en: 'Elevated candelabra centerpieces', ur: 'شمع دانوں کے ساتھ پھولوں کے گلدستے' },
        { en: 'Ceremonial arch & pillar florals', ur: 'محرابوں اور ستونوں پر پھولوں کی آرائش' },
      ],
      image: IMAGES.floralReception,
      imageAlt: {
        en: 'Bespoke cascading white orchids and garden roses floral decoration concept',
        ur: 'سفید آرکڈ اور گلاب کے پھولوں کی آرائش کا تصور',
      },
      plannerEventType: 'Other',
      whatsappContextKey: 'floral',
    },
    {
      id: 'event-entrance',
      slug: 'event-entrance-decoration',
      enabled: true,
      title: { en: 'Event Entrance Decoration', ur: 'داخلی راستے کی سجاوٹ' },
      shortDescription: {
        en: 'Memorable guest arrival walkways framed with floral arches, drapery, and candlelight.',
        ur: 'مہمانوں کے استقبال کے لیے پھولوں کی محرابوں، پردوں اور شمعوں سے سجا داخلی راستہ۔',
      },
      fullDescription: {
        en: 'Create a lasting first impression with welcoming entrance tunnels, floral columns, mirrored or carpet walkways, and warm candle clusters.',
        ur: 'تقریب کے آغاز پر ہی شاندار تاثر قائم کرنے کے لیے پھولوں کے دروازے، روشن راہداری اور نفیس استقبال۔',
      },
      highlights: [
        { en: 'Grand welcome archways & frames', ur: 'شاندار استقبالیہ محرابیں' },
        { en: 'Candlelit hurricane walkway styling', ur: 'شمعوں سے روشن داخلی راہداری' },
        { en: 'Welcome board & floral pedestals', ur: 'خوش آمدید بورڈ اور پھولوں کے ستون' },
      ],
      image: IMAGES.nikkahEntrance,
      imageAlt: {
        en: 'Candlelit floral event entrance walkway decoration concept',
        ur: 'پھولوں اور موم بتیوں سے سجا داخلی راستہ',
      },
      plannerEventType: 'Wedding',
      whatsappContextKey: 'entrance',
    },
    {
      id: 'home-event',
      slug: 'home-event-decoration',
      enabled: true,
      title: { en: 'Home Event Decoration', ur: 'گھریلو تقریبات کی سجاوٹ' },
      shortDescription: {
        en: 'Space-conscious luxury styling that transforms living rooms, terraces, and lawns at home.',
        ur: 'گھر کے لان، چھت یا کمرے کو تقریب کے لیے پُروقار اور دلکش انداز میں سجانا۔',
      },
      fullDescription: {
        en: 'Intimate home event transformations tailored to residential proportions—bringing refined floral backdrops, warm lighting, and graceful seating into your home.',
        ur: 'گھر کی فضا کے مطابق متناسب سجاوٹ، خوبصورت بیک ڈراپ، نرم روشنیاں اور مہمانوں کے لیے آرام دہ نشست۔',
      },
      highlights: [
        { en: 'Tailored to home lounges & lawns', ur: 'گھریلو لان اور ہال کے مطابق ڈیزائن' },
        { en: 'Delicate fairy light & drape canopies', ur: 'پردوں اور روشنیوں کا خوبصورت جال' },
        { en: 'Intimate family ceremony focus', ur: 'خاندانی تقریبات کے لیے پُرسکون ماحول' },
      ],
      image: IMAGES.mehndiStage,
      imageAlt: {
        en: 'Intimate home event courtyard floral and lantern decoration concept',
        ur: 'گھریلو تقریب کے لیے پھولوں اور فانوس کی سجاوٹ',
      },
      plannerEventType: 'Other',
      whatsappContextKey: 'home-event',
    },
    {
      id: 'table-decoration',
      slug: 'table-decoration',
      enabled: true,
      title: { en: 'Table Decoration', ur: 'میزوں کی سجاوٹ' },
      shortDescription: {
        en: 'Crisp linens, antique gold candelabras, floral runners, and coordinated guest tablescapes.',
        ur: 'نفیس دسترخوان، سنہری شمع دان، پھولوں کے سینٹر پیس اور ہم آہنگ میز آرائش۔',
      },
      fullDescription: {
        en: 'Cohesive guest table styling combining layered floral centerpieces, glowing votives, refined charger accents, and balanced table layouts.',
        ur: 'مہمانوں کی میزوں کے لیے تازہ پھولوں، موم بتیوں اور سنہری آرائشی عناصر پر مشتمل نفیس ترتیب۔',
      },
      highlights: [
        { en: 'High & low floral centerpiece styling', ur: 'بلند اور میز سطح کے پھولوں کے گلدستے' },
        { en: 'Gold candelabras & glass votives', ur: 'سنہری شمع دان اور شیشے کے چراغ' },
        { en: 'Head table & family table focus', ur: 'خاص مہمانوں اور خاندانی میزوں کی آرائش' },
      ],
      image: IMAGES.floralReception,
      imageAlt: {
        en: 'Luxury wedding reception table decoration with gold candelabras and white orchids',
        ur: 'استقبالیہ میزوں پر سنہری شمع دانوں اور سفید پھولوں کی سجاوٹ',
      },
      plannerEventType: 'Walima',
      whatsappContextKey: 'table',
    },
    {
      id: 'customized-theme',
      slug: 'customized-theme-decoration',
      enabled: true,
      title: { en: 'Customized Theme Decoration', ur: 'کسٹمائزڈ تھیم سجاوٹ' },
      shortDescription: {
        en: 'Original bespoke concepts built from your personal vision, moodboard, and celebration palette.',
        ur: 'آپ کے ذاتی ذوق، پسندیدہ رنگوں اور منفرد تصور کے مطابق خصوصی تھیم کی سجاوٹ۔',
      },
      fullDescription: {
        en: 'Have a specific aesthetic in mind? We collaborate from your inspiration references to craft a unified decoration concept tailored exclusively to your occasion.',
        ur: 'اگر آپ کے ذہن میں کوئی خاص تصور ہے تو ہم آپ کی پسند کے مطابق مکمل طور پر منفرد اور ہم آہنگ سجاوٹ تیار کرتے ہیں۔',
      },
      highlights: [
        { en: 'Built around your inspiration moodboard', ur: 'آپ کے فراہم کردہ حوالوں کے مطابق ڈیزائن' },
        { en: 'Custom color, floral & texture pairing', ur: 'رنگوں، پھولوں اور کپڑوں کا خصوصی انتخاب' },
        { en: 'Cohesive entrance-to-stage styling', ur: 'داخلی راستے سے اسٹیج تک مکمل ہم آہنگی' },
      ],
      image: IMAGES.venueAfter,
      imageAlt: {
        en: 'Full hall customized luxury event decoration concept',
        ur: 'مکمل ہال کی کسٹمائزڈ لگژری سجاوٹ کا تصور',
      },
      plannerEventType: 'Other',
      whatsappContextKey: 'custom',
    },
  ],

  // Signature Decoration Styles (Proposed editable collections)
  styles: [
    {
      id: 'royal-elegance',
      enabled: true,
      name: { en: 'Royal Elegance', ur: 'شاہانہ وقار' },
      subtitle: { en: 'Grand Arches · Chandeliers · Mirrored Aisles', ur: 'عظیم محرابیں · فانوس · آئینہ راہداری' },
      description: {
        en: 'Designed for grand receptions and formal Barat or Walima evenings. Layered ivory blooms, brushed antique-gold latticework, crystal chandeliers, and candlelit mirrored aisles create unmistakable stature.',
        ur: 'بارات اور ولیمہ کی شاندار تقریبات کے لیے موزوں۔ سفید پھولوں کی تہیں، سنہری جالی دار محرابیں، کرسٹل فانوس اور روشن راہداری ایک شاہانہ ماحول پیدا کرتی ہے۔',
      },
      elements: [
        { en: 'Architectural antique-gold arches', ur: 'سنہری فنِ تعمیر کی محرابیں' },
        { en: 'Crystal chandeliers & warm spotlighting', ur: 'کرسٹل فانوس اور نرم روشنیاں' },
        { en: 'Mirrored aisles with pillar candle clusters', ur: 'شمعوں سے سجی آئینہ راہداری' },
      ],
      paletteNote: { en: 'Warm Ivory · Champagne · Antique Gold', ur: 'آئیوری · شیمپین · قدیم سنہری' },
      image: IMAGES.weddingStage,
      imageAlt: {
        en: 'Royal Elegance Pakistani wedding stage styling reference',
        ur: 'شاہانہ انداز میں شادی کے اسٹیج کی سجاوٹ',
      },
      plannerStyleId: 'Royal Elegance',
    },
    {
      id: 'floral-romance',
      enabled: true,
      name: { en: 'Floral Romance', ur: 'پھولوں کی نزاکت' },
      subtitle: { en: 'Garden Roses · Phalaenopsis Orchids · Candlelight', ur: 'باغ کے گلاب · آرکڈ · شمعوں کی روشنی' },
      description: {
        en: 'Lush botanical compositions where fresh blooms take center stage. Cascading white orchids, ivory garden roses, tall gold candelabras, and soft chiffon drapery evoke timeless grace.',
        ur: 'تازہ پھولوں کی دلکش اور نازک ترتیب جہاں سفید آرکڈ، گلاب، سنہری شمع دان اور ہلکے پردے تقریب کو لازوال حسن بخشتے ہیں۔',
      },
      elements: [
        { en: 'Cascading floral canopies & runners', ur: 'لٹکتے پھولوں کی چھت اور بیلیں' },
        { en: 'Tall gold candelabras & glass votives', ur: 'بلند سنہری شمع دان' },
        { en: 'Soft ivory chiffon & linen textures', ur: 'نرم آئیوری کپڑوں کی تہیں' },
      ],
      paletteNote: { en: 'Pure Ivory · Soft Blush · Botanical Green', ur: 'سفید · ہلکا گلابی · قدرتی سبز' },
      image: IMAGES.floralReception,
      imageAlt: {
        en: 'Floral Romance luxury reception tablescape and orchid candelabra styling reference',
        ur: 'پھولوں اور شمع دانوں پر مبنی رومانوی سجاوٹ',
      },
      plannerStyleId: 'Floral Romance',
    },
    {
      id: 'traditional-pakistani',
      enabled: true,
      name: { en: 'Traditional Pakistani', ur: 'روایتی پاکستانی انداز' },
      subtitle: { en: 'Jasmine & Marigold · Brass Lanterns · Heritage Craft', ur: 'موتیا اور گیندا · پیتل کے فانوس · ثقافتی حسن' },
      description: {
        en: 'A refined tribute to heritage Mehndi, Mayun, and cultural festivities. Hand-strung jasmine and marigold garlands, hammered brass lanterns, embroidered bolsters, and warm fairy-light curtains.',
        ur: 'مہندی اور مایوں کی ثقافتی روایات کا نفیس عکاس۔ موتیا اور گیندے کے ہار، پیتل کے فانوس، کڑھائی والے کشن اور سنہری روشنیاں۔',
      },
      elements: [
        { en: 'Suspended jasmine & marigold floral curtains', ur: 'موتیا اور گیندے کی لٹکتی لڑیاں' },
        { en: 'Hammered antique brass lanterns', ur: 'قدیم طرز کے پیتل کے فانوس' },
        { en: 'Embroidered diwan & bolster lounge seating', ur: 'روایتی کڑھائی والی دیوان نشست' },
      ],
      paletteNote: { en: 'Saffron Gold · Jasmine White · Warm Brass', ur: 'زعفرانی سنہری · موتیا سفید · پیتل' },
      image: IMAGES.mehndiStage,
      imageAlt: {
        en: 'Traditional Pakistani Mehndi stage decoration with brass lanterns and floral garlands',
        ur: 'روایتی پاکستانی مہندی اسٹیج کی سجاوٹ',
      },
      plannerStyleId: 'Traditional Pakistani',
    },
    {
      id: 'modern-minimal',
      enabled: true,
      name: { en: 'Modern Minimal', ur: 'جدید اور سادہ وقار' },
      subtitle: { en: 'Clean Geometry · Sheer Draping · Understated Luxury', ur: 'سادہ خطوط · شفاف پردے · نفیس سادگی' },
      description: {
        en: 'Editorial restraint for Nikkah ceremonies, intimate engagements, and contemporary spaces. Clean architectural frames, asymmetrical white florals, travertine pedestals, and generous breathing room.',
        ur: 'نکاح اور نجی تقریبات کے لیے سادگی اور وقار کا حسین امتزاج۔ صاف ستھرے فریم، متوازن سفید پھول اور جدید روشنی۔',
      },
      elements: [
        { en: 'Asymmetrical architectural floral framing', ur: 'جدید اور متوازن پھولوں کا فریم' },
        { en: 'Travertine plinths & glass candle cylinders', ur: 'سنگِ مرمر کے ستون اور شیشے کی شمعیں' },
        { en: 'Crisp monochrome ivory & brushed gold', ur: 'آئیوری اور ہلکے سنہری رنگ کی ہم آہنگی' },
      ],
      paletteNote: { en: 'Warm Ivory · Stone Neutral · Brushed Gold', ur: 'گرم آئیوری · پتھر رنگ · برشڈ گولڈ' },
      image: IMAGES.nikkahEntrance,
      imageAlt: {
        en: 'Modern Minimal Nikkah floral arch and travertine candle styling reference',
        ur: 'جدید سادہ انداز میں نکاح کی سجاوٹ',
      },
      plannerStyleId: 'Modern Minimal',
    },
  ],

  // Centralized Portfolio Photography Array (Visual styling references only)
  portfolio: [
    {
      id: 'port-1',
      category: 'Wedding Stages',
      title: { en: 'Ivory Arch & Crystal Stage Concept', ur: 'آئیوری محراب اور کرسٹل اسٹیج تصور' },
      caption: {
        en: 'Visual styling reference — layered white florals, antique-gold lattice, and mirrored aisle.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — سفید پھول، سنہری جالی اور آئینہ راہداری۔',
      },
      image: IMAGES.weddingStage,
      imageAlt: { en: 'Wedding stage visual styling reference in ivory and gold', ur: 'شادی اسٹیج کی سجاوٹ کا حوالہ' },
      aspect: 'landscape',
    },
    {
      id: 'port-2',
      category: 'Mehndi',
      title: { en: 'Twilight Brass & Jasmine Mehndi Concept', ur: 'فانوس اور موتیا مہندی تصور' },
      caption: {
        en: 'Visual styling reference — hammered brass lanterns with jasmine and saffron florals.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — پیتل کے فانوس اور موتیا کی لڑیاں۔',
      },
      image: IMAGES.mehndiStage,
      imageAlt: { en: 'Mehndi stage decoration visual styling reference', ur: 'مہندی اسٹیج کی سجاوٹ کا حوالہ' },
      aspect: 'landscape',
    },
    {
      id: 'port-3',
      category: 'Floral Decoration',
      title: { en: 'Candelabra & Orchid Tablescape Concept', ur: 'شمع دان اور آرکڈ میز آرائش' },
      caption: {
        en: 'Visual styling reference — cascading phalaenopsis orchids and candlelight.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — سفید آرکڈ اور شمعوں کی روشنی۔',
      },
      image: IMAGES.floralReception,
      imageAlt: { en: 'Luxury floral table centerpiece visual reference', ur: 'پھولوں کی میز سجاوٹ کا حوالہ' },
      aspect: 'landscape',
    },
    {
      id: 'port-4',
      category: 'Nikkah',
      title: { en: 'Sheer Chiffon & White Rose Nikkah Concept', ur: 'شفاف پردوں اور سفید گلابوں کا نکاح' },
      caption: {
        en: 'Visual styling reference — asymmetric floral arch with ivory drapery.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — سفید گلابوں کی محراب اور نرم پردے۔',
      },
      image: IMAGES.nikkahEntrance,
      imageAlt: { en: 'Nikkah ceremony archway visual styling reference', ur: 'نکاح محراب کی سجاوٹ کا حوالہ' },
      aspect: 'portrait',
    },
    {
      id: 'port-5',
      category: 'Walima',
      title: { en: 'Grand Hall Reception Transformation Concept', ur: 'ولیمہ استقبالیہ ہال کا مکمل تصور' },
      caption: {
        en: 'Visual styling reference — full-hall floral canopy, chandeliers, and dining styling.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — ہال کی مکمل سجاوٹ اور فانوس۔',
      },
      image: IMAGES.venueAfter,
      imageAlt: { en: 'Walima reception hall decoration visual reference', ur: 'ولیمہ ہال کی سجاوٹ کا حوالہ' },
      aspect: 'landscape',
    },
    {
      id: 'port-6',
      category: 'Barat',
      title: { en: 'Regal Barat Walkway & Stage Concept', ur: 'بارات اسٹیج اور واک وے تصور' },
      caption: {
        en: 'Visual styling reference — grand symmetrical stage and candle-lined aisle.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — متوازن شاہانہ اسٹیج اور روشن راہداری۔',
      },
      image: IMAGES.weddingStage,
      imageAlt: { en: 'Barat stage decoration visual styling reference', ur: 'بارات اسٹیج کی سجاوٹ کا حوالہ' },
      aspect: 'square',
    },
    {
      id: 'port-7',
      category: 'Mayun',
      title: { en: 'Heritage Courtyard Mayun Concept', ur: 'مایوں کی روایتی سجاوٹ کا تصور' },
      caption: {
        en: 'Visual styling reference — warm fairy-light backdrop and floral columns.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — سنہری روشنیاں اور پھولوں کے ستون۔',
      },
      image: IMAGES.mehndiStage,
      imageAlt: { en: 'Mayun decoration visual styling reference', ur: 'مایوں کی سجاوٹ کا حوالہ' },
      aspect: 'square',
    },
    {
      id: 'port-8',
      category: 'Event Entrances',
      title: { en: 'Candlelit Travertine Entrance Concept', ur: 'شمعوں سے سجا داخلی راستہ' },
      caption: {
        en: 'Visual styling reference — travertine pedestals and glass candle hurricanes.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — سنگِ مرمر کے ستون اور موم بتیاں۔',
      },
      image: IMAGES.nikkahEntrance,
      imageAlt: { en: 'Event entrance decoration visual styling reference', ur: 'داخلی راستے کی سجاوٹ کا حوالہ' },
      aspect: 'portrait',
    },
    {
      id: 'port-9',
      category: 'Engagement',
      title: { en: 'Intimate Floral Engagement Concept', ur: 'منگنی کی تقریب کا فلورل تصور' },
      caption: {
        en: 'Visual styling reference — romantic ivory floral arrangements and table accents.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — منگنی کی میز اور پھولوں کی سجاوٹ۔',
      },
      image: IMAGES.floralReception,
      imageAlt: { en: 'Engagement decoration visual styling reference', ur: 'منگنی کی سجاوٹ کا حوالہ' },
      aspect: 'landscape',
    },
    {
      id: 'port-10',
      category: 'Birthdays',
      title: { en: 'Evening Milestone Celebration Concept', ur: 'سالگرہ کی شام کی سجاوٹ کا تصور' },
      caption: {
        en: 'Visual styling reference — candlelit banquet styling and floral framing.',
        ur: 'سجاوٹ کا تصوراتی حوالہ — شمعوں اور پھولوں سے سجی تقریب۔',
      },
      image: IMAGES.venueAfter,
      imageAlt: { en: 'Birthday celebration decoration visual reference', ur: 'سالگرہ کی سجاوٹ کا حوالہ' },
      aspect: 'landscape',
    },
  ],

  beforeAfter: {
    beforeImage: IMAGES.venueBefore,
    afterImage: IMAGES.venueAfter,
    beforeLabel: { en: 'Unstyled Venue', ur: 'سادہ خالی ہال' },
    afterLabel: { en: 'Styled Celebration', ur: 'آراستہ تقریب' },
  },

  faqs: [
    {
      id: 'faq-1',
      question: {
        en: 'How can I book RS Events?',
        ur: 'میں آر ایس ایونٹس کی بکنگ کیسے کروا سکتا ہوں؟',
      },
      answer: {
        en: 'You can submit your celebration details through our 5-step Decoration Inquiry Planner right on this page. Once owner contact channels are active, your formatted inquiry can also be sent directly on WhatsApp.',
        ur: 'آپ اسی ویب سائٹ پر موجود 5 مراحل پر مشتمل ڈیکوریشن انکوائری پلانر کے ذریعے اپنی تقریب کی تفصیلات فراہم کر سکتے ہیں۔ رابطہ نمبر فعال ہونے پر یہی پیغام براہِ راست واٹس ایپ پر بھی بھیجا جا سکے گا۔',
      },
    },
    {
      id: 'faq-2',
      question: {
        en: 'How early should I book event decoration?',
        ur: 'تقریب کی سجاوٹ کی بکنگ کتنی جلدی کروانی چاہیے؟',
      },
      answer: {
        en: 'We recommend initiating your decoration inquiry as soon as your event date and venue are settled so there is ample time to plan floral sourcing, custom props, and stage layout details.',
        ur: 'مشورہ ہے کہ جیسے ہی آپ کی تقریب کی تاریخ اور جگہ طے ہو جائے، سجاوٹ کے لیے رابطہ کر لیں تاکہ ڈیزائن اور پھولوں کی تیاری کے لیے مناسب وقت میسر ہو۔',
      },
    },
    {
      id: 'faq-3',
      question: {
        en: 'Can I request a customized decoration theme?',
        ur: 'کیا میں اپنی پسند کی کسٹمائزڈ تھیم بنوا سکتا ہوں؟',
      },
      answer: {
        en: 'Yes. Select "Customized Theme" in our Decoration Inquiry Planner or include your desired palette, floral preferences, and ceremony details so our team can prepare a tailored concept.',
        ur: 'جی ہاں! آپ انکوائری پلانر میں کسٹمائزڈ تھیم منتخب کر کے اپنے پسندیدہ رنگوں اور انداز کی تفصیلات درج کر سکتے ہیں۔',
      },
    },
    {
      id: 'faq-4',
      question: {
        en: 'Do you provide wedding stage decoration?',
        ur: 'کیا آپ شادی کے اسٹیج کی سجاوٹ فراہم کرتے ہیں؟',
      },
      answer: {
        en: 'Yes. Wedding stage decoration—including Nikkah, Mehndi, Mayun, Barat, and Walima stages—is one of our core decoration specialties.',
        ur: 'جی ہاں، نکاح، مہندی، مایوں، بارات اور ولیمہ کے اسٹیج کی سجاوٹ ہماری بنیادی خدمات میں شامل ہے۔',
      },
    },
    {
      id: 'faq-5',
      question: {
        en: 'Can I share inspiration photographs?',
        ur: 'کیا میں اپنی پسند کی تصاویر یا آئیڈیاز شیئر کر سکتا ہوں؟',
      },
      answer: {
        en: 'Yes. Step 5 of our Decoration Inquiry Planner includes a dedicated field for inspiration or reference links so we can understand the visual mood you envision.',
        ur: 'جی ہاں، انکوائری پلانر کے پانچویں مرحلے میں آپ اپنے پسندیدہ ڈیزائن یا ریفرنس لنک شامل کر سکتے ہیں۔',
      },
    },
    {
      id: 'faq-6',
      question: {
        en: 'Can I request floral decoration?',
        ur: 'کیا صرف پھولوں کی سجاوٹ کی درخواست دی جا سکتی ہے؟',
      },
      answer: {
        en: 'Yes. You can request dedicated floral decoration for stages, event entrances, arches, and guest tables.',
        ur: 'جی ہاں، آپ اسٹیج، داخلی راستے، محرابوں اور میزوں کے لیے خصوصی پھولوں کی سجاوٹ کی درخواست کر سکتے ہیں۔',
      },
    },
    {
      id: 'faq-7',
      question: {
        en: 'How can I receive a decoration quotation?',
        ur: 'سجاوٹ کا تخمینہ (کوٹیشن) کیسے حاصل کیا جا سکتا ہے؟',
      },
      answer: {
        en: 'Complete our interactive Decoration Inquiry Planner with your event type, date, guest estimate, and preferred style. Custom quotations are prepared based on your specific venue size and styling requirements.',
        ur: 'انکوائری پلانر میں اپنی تقریب کی نوعیت، تاریخ، مہمانوں کی تعداد اور پسندیدہ اسٹائل منتخب کریں۔ آپ کے ہال اور ضروریات کے مطابق خصوصی کوٹیشن تیار کی جائے گی۔',
      },
    },
  ],
};

// Utility helpers derived strictly from centralized config
export function isValidPhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && !value.includes('OWNER TO PROVIDE');
}

export function hasValidWhatsApp(config: BusinessConfiguration = businessConfig): boolean {
  return isValidPhoneNumber(config.whatsappNumber);
}

export function hasValidPhone(config: BusinessConfiguration = businessConfig): boolean {
  return isValidPhoneNumber(config.displayPhone);
}

export function getWhatsAppUrl(
  message: string,
  config: BusinessConfiguration = businessConfig
): string | null {
  if (!hasValidWhatsApp(config)) return null;
  const cleanNumber = config.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function getCallUrl(config: BusinessConfiguration = businessConfig): string | null {
  if (!hasValidPhone(config)) return null;
  const clean = config.displayPhone.replace(/[^\d+]/g, '');
  return `tel:${clean}`;
}

export const CONTEXTUAL_WHATSAPP_MESSAGES: Record<string, string> = {
  general:
    'Assalam-o-Alaikum RS Events, I would like to inquire about event decoration and styling for an upcoming celebration.',
  'wedding-stage':
    'Assalam-o-Alaikum RS Events, I am interested in Wedding Stage Decoration and would like to discuss styling options and availability.',
  mehndi:
    'Assalam-o-Alaikum RS Events, I would like to inquire about Mehndi Decoration concepts and styling.',
  mayun:
    'Assalam-o-Alaikum RS Events, I am planning a Mayun ceremony and would like to discuss decoration ideas.',
  nikkah:
    'Assalam-o-Alaikum RS Events, I would like to inquire about elegant Nikkah Decoration styling.',
  barat:
    'Assalam-o-Alaikum RS Events, I am interested in Barat Stage Decoration and would love to request a quotation.',
  walima:
    'Assalam-o-Alaikum RS Events, I would like to inquire about Walima Decoration and reception styling.',
  engagement:
    'Assalam-o-Alaikum RS Events, I am planning an Engagement ceremony and would like to discuss decoration options.',
  birthday:
    'Assalam-o-Alaikum RS Events, I would like to inquire about Birthday Decoration styling.',
  'bridal-shower':
    'Assalam-o-Alaikum RS Events, I would like to inquire about Bridal Shower Decoration.',
  'baby-shower':
    'Assalam-o-Alaikum RS Events, I would like to inquire about Baby Shower Decoration.',
  floral:
    'Assalam-o-Alaikum RS Events, I am interested in customized Floral Decoration for an event.',
  entrance:
    'Assalam-o-Alaikum RS Events, I would like to inquire about Event Entrance Decoration.',
  'home-event':
    'Assalam-o-Alaikum RS Events, I am planning a Home Event and would like to discuss decoration options.',
  table:
    'Assalam-o-Alaikum RS Events, I would like to inquire about Table Decoration and centerpiece styling.',
  custom:
    'Assalam-o-Alaikum RS Events, I have a Customized Theme Decoration concept in mind and would like to request a quote.',
  greeting:
    'Assalam-o-Alaikum RS Events! I am planning an upcoming event and would love to discuss decoration ideas with you.',
};

export function trackWhatsAppClick(source: string, contextKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    const win = window as unknown as {
      dataLayer?: Array<Record<string, unknown>>;
      gtag?: (...args: unknown[]) => void;
    };
    if (typeof win.gtag === 'function') {
      win.gtag('event', 'whatsapp_cta_click', {
        event_category: 'engagement',
        event_label: `${source}:${contextKey}`,
      });
    }
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({
        event: 'whatsapp_cta_click',
        source,
        contextKey,
      });
    }
    window.dispatchEvent(
      new CustomEvent('rs_events_whatsapp_click', {
        detail: { source, contextKey, timestamp: Date.now() },
      })
    );
  } catch {
    // Analytics must never interrupt conversion navigation
  }
}
