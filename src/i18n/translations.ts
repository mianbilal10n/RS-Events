export type Language = 'en' | 'ur';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    styles: string;
    portfolio: string;
    whyUs: string;
    contact: string;
    requestQuote: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    supportingText: string;
    urduAccent: string;
    exploreBtn: string;
    quoteBtn: string;
    scrollLabel: string;
  };
  marquee: string[];
  about: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    p3: string;
    pillars: { title: string; detail: string }[];
    cta: string;
  };
  services: {
    kicker: string;
    heading: string;
    subtitle: string;
    exploreBtn: string;
    quoteBtn: string;
    showAll: string;
    showFeatured: string;
    modalHighlights: string;
    close: string;
  };
  styles: {
    kicker: string;
    heading: string;
    subtitle: string;
    exploreBtn: string;
    quoteBtn: string;
    paletteLabel: string;
    signatureElements: string;
  };
  planner: {
    kicker: string;
    heading: string;
    subtitle: string;
    stepOf: string;
    previous: string;
    next: string;
    saveDate: string;
    copySummary: string;
    copiedSummary: string;
    sendWhatsApp: string;
    ownerPendingNote: string;
    steps: {
      eventType: string;
      eventDate: string;
      guestCount: string;
      style: string;
      details: string;
    };
    stepTitles: string[];
    eventTypes: { value: string; label: string }[];
    guestCounts: { value: string; label: string }[];
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      cityVenue: string;
      cityVenuePlaceholder: string;
      requirements: string;
      requirementsPlaceholder: string;
      inspiration: string;
      inspirationPlaceholder: string;
    };
    validation: {
      selectEventType: string;
      selectDate: string;
      selectGuests: string;
      selectStyle: string;
      enterName: string;
      enterPhone: string;
      enterCity: string;
    };
    calendar: {
      months: string[];
      weekdays: string[];
      selectedLabel: string;
      clear: string;
    };
  };
  portfolio: {
    kicker: string;
    heading: string;
    subtitle: string;
    referenceNotice: string;
    allCategories: string;
    requestCategoryQuote: string;
    lightboxPrev: string;
    lightboxNext: string;
    lightboxClose: string;
    categories: { key: string; label: string }[];
  };
  beforeAfter: {
    kicker: string;
    heading: string;
    subtitle: string;
    dragHint: string;
  };
  whyUs: {
    kicker: string;
    heading: string;
    subtitle: string;
    points: { title: string; description: string }[];
  };
  process: {
    kicker: string;
    heading: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
  };
  packages: {
    kicker: string;
    heading: string;
    subtitle: string;
    cta: string;
  };
  testimonials: {
    kicker: string;
    heading: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subtitle: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
    cityLabel: string;
    hoursLabel: string;
    emailLabel: string;
    toBeConfirmed: string;
    chatWhatsApp: string;
    callNow: string;
    copyNumber: string;
    copyAddress: string;
    copiedToast: string;
    qrTitle: string;
    qrSubtitle: string;
    getDirections: string;
    pendingContactNote: string;
    followUs: string;
  };
  footer: {
    quickNav: string;
    servicesTitle: string;
    contactTitle: string;
    closingUrdu: string;
    rights: string;
    referenceDisclaimer: string;
    inquireNow: string;
  };
  whatsapp: {
    floatingGreeting: string;
    dismiss: string;
    ariaOpen: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      styles: 'Styles',
      portfolio: 'Portfolio',
      whyUs: 'Why Choose Us',
      contact: 'Contact',
      requestQuote: 'Request a Quote',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'EVENT DECORATION · CREATIVE STYLING · BEAUTIFUL CELEBRATIONS',
      headlinePrefix: 'Beautiful Spaces.',
      headlineHighlight: 'Unforgettable Celebrations.',
      supportingText:
        'Every special occasion deserves beautiful details. RS Events transforms ordinary spaces into elegant celebration settings through creative decoration, thoughtful styling and beautiful event designs.',
      urduAccent: 'ہر تقریب کو خوبصورتی سے سجائیں',
      exploreBtn: 'Explore Our Decoration',
      quoteBtn: 'Request a Quote',
      scrollLabel: 'Scroll to discover',
    },
    marquee: [
      'WEDDINGS',
      'MEHNDI',
      'MAYUN',
      'NIKKAH',
      'ENGAGEMENT',
      'BIRTHDAYS',
      'RECEPTIONS',
      'CELEBRATIONS',
    ],
    about: {
      kicker: 'ABOUT RS EVENTS',
      heading: 'Every Celebration Deserves a Beautiful Setting.',
      p1: 'A celebration becomes truly memorable when the atmosphere reflects the warmth and significance of the occasion. At RS Events, every space is approached with sensitivity to proportion, light, texture, and cultural grace.',
      p2: 'From statement wedding stages and floral reception canopies to intimate home ceremonies, our focus rests strictly on refined event decoration and visual styling—never generic templates or cluttered setups.',
      p3: 'Through personalized concepts, harmonious color palettes, and careful attention to detail, we turn blank halls, gardens, and family lounges into welcoming spaces ready to hold lifelong memories.',
      pillars: [
        {
          title: 'Personalized Concepts',
          detail: 'Tailored around your ceremony traditions, venue dimensions, and aesthetic vision.',
        },
        {
          title: 'Thoughtful Styling',
          detail: 'Balanced florals, warm lighting, and refined textures crafted with restraint.',
        },
        {
          title: 'Detail-Led Preparation',
          detail: 'Every entrance, aisle, stage frame, and dining table styled as one cohesive story.',
        },
      ],
      cta: 'Plan Your Decoration',
    },
    services: {
      kicker: 'DECORATION SERVICES',
      heading: 'Curated Styling for Every Occasion',
      subtitle:
        'Dedicated solely to event decoration, stage artistry, and floral design—crafted to match the tone and traditions of your gathering.',
      exploreBtn: 'Explore Service',
      quoteBtn: 'Request a Quote',
      showAll: 'View All 15 Decoration Services',
      showFeatured: 'Show Featured Services',
      modalHighlights: 'Key Styling Focus',
      close: 'Close',
    },
    styles: {
      kicker: 'SIGNATURE DECORATION STYLES',
      heading: 'Four Distinct Aesthetic Directions',
      subtitle:
        'Explore our proposed signature styling collections—each fully customizable to complement your venue architecture and celebration palette.',
      exploreBtn: 'Explore Style',
      quoteBtn: 'Request a Quote',
      paletteLabel: 'Signature Palette',
      signatureElements: 'Defining Elements',
    },
    planner: {
      kicker: 'DECORATION INQUIRY PLANNER',
      heading: 'Compose Your Celebration Brief',
      subtitle:
        'Share your occasion details in five guided steps. Generate a structured inquiry summary and save your event date directly to your calendar.',
      stepOf: 'Step',
      previous: 'Previous',
      next: 'Continue',
      saveDate: 'Save Event Date (.ics)',
      copySummary: 'Copy Inquiry Summary',
      copiedSummary: 'Inquiry summary copied',
      sendWhatsApp: 'Send Inquiry via WhatsApp',
      ownerPendingNote:
        'Direct WhatsApp dispatch will activate automatically once the owner confirms their WhatsApp number. You can copy your complete inquiry summary or save your event date below.',
      steps: {
        eventType: 'Occasion',
        eventDate: 'Date',
        guestCount: 'Guests',
        style: 'Style',
        details: 'Details',
      },
      stepTitles: [
        'Select Your Event Type',
        'Choose Your Event Date',
        'Estimated Guest Count',
        'Select Your Preferred Decoration Style',
        'Share Your Contact & Styling Details',
      ],
      eventTypes: [
        { value: 'Wedding', label: 'Wedding' },
        { value: 'Mehndi', label: 'Mehndi' },
        { value: 'Mayun', label: 'Mayun' },
        { value: 'Nikkah', label: 'Nikkah' },
        { value: 'Barat', label: 'Barat' },
        { value: 'Walima', label: 'Walima' },
        { value: 'Engagement', label: 'Engagement' },
        { value: 'Birthday', label: 'Birthday' },
        { value: 'Bridal Shower', label: 'Bridal Shower' },
        { value: 'Baby Shower', label: 'Baby Shower' },
        { value: 'Other', label: 'Other' },
      ],
      guestCounts: [
        { value: 'Under 50', label: 'Under 50' },
        { value: '50–100', label: '50–100' },
        { value: '100–200', label: '100–200' },
        { value: '200–400', label: '200–400' },
        { value: '400–600', label: '400–600' },
        { value: '600+', label: '600+' },
        { value: 'Not decided yet', label: 'Not decided yet' },
      ],
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        phone: 'Phone / WhatsApp Number',
        phonePlaceholder: 'e.g. +92 3XX XXXXXXX',
        cityVenue: 'City or Venue Location',
        cityVenuePlaceholder: 'City, marquee, hotel, or home location',
        requirements: 'Decoration Requirements',
        requirementsPlaceholder:
          'Describe stage ideas, preferred floral colors, entrance styling, or seating notes...',
        inspiration: 'Inspiration or Reference Link (Optional)',
        inspirationPlaceholder: 'https://...',
      },
      validation: {
        selectEventType: 'Please select an event type to proceed.',
        selectDate: 'Please select a date on the calendar.',
        selectGuests: 'Please select an estimated guest count.',
        selectStyle: 'Please choose a decoration style.',
        enterName: 'Please enter your full name.',
        enterPhone: 'Please enter a valid contact number.',
        enterCity: 'Please enter your city or venue location.',
      },
      calendar: {
        months: [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December',
        ],
        weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        selectedLabel: 'Selected Event Date',
        clear: 'Clear Date',
      },
    },
    portfolio: {
      kicker: 'DECORATION PORTFOLIO',
      heading: 'Visual Styling Inspiration',
      subtitle:
        'Browse aesthetic concepts across stages, ceremonial entrances, floral tablescapes, and reception environments.',
      referenceNotice:
        'Note: Photographs displayed here serve as visual styling references illustrating decoration direction and aesthetic concepts.',
      allCategories: 'All Concepts',
      requestCategoryQuote: 'Request a Quote for This Category',
      lightboxPrev: 'Previous image',
      lightboxNext: 'Next image',
      lightboxClose: 'Close lightbox',
      categories: [
        { key: 'All', label: 'All' },
        { key: 'Wedding Stages', label: 'Wedding Stages' },
        { key: 'Mehndi', label: 'Mehndi' },
        { key: 'Mayun', label: 'Mayun' },
        { key: 'Nikkah', label: 'Nikkah' },
        { key: 'Barat', label: 'Barat' },
        { key: 'Walima', label: 'Walima' },
        { key: 'Engagement', label: 'Engagement' },
        { key: 'Birthdays', label: 'Birthdays' },
        { key: 'Floral Decoration', label: 'Floral Decoration' },
        { key: 'Event Entrances', label: 'Event Entrances' },
      ],
    },
    beforeAfter: {
      kicker: 'VENUE TRANSFORMATION',
      heading: 'See the Beauty of a Thoughtfully Styled Space',
      subtitle:
        'Drag the divider across the hall to compare an unadorned venue with a warmly lit floral celebration setting.',
      dragHint: 'Drag or use Left / Right arrow keys to compare',
    },
    whyUs: {
      kicker: 'WHY CHOOSE RS EVENTS',
      heading: 'Crafted with Restraint, Warmth & Precision',
      subtitle:
        'Six foundational principles guiding how every celebration backdrop, entrance, and tablescape is composed.',
      points: [
        {
          title: 'Creative Decoration Concepts',
          description:
            'Thoughtfully conceived stage and hall themes built around visual harmony rather than repetitive templates.',
        },
        {
          title: 'Personalized Styling',
          description:
            'Color palettes, floral textures, and seating compositions adapted to suit your family traditions and venue.',
        },
        {
          title: 'Attention to Detail',
          description:
            'Deliberate focus on proportion, candle placement, linen drape, and lighting angles across the entire room.',
        },
        {
          title: 'Elegant Floral Arrangements',
          description:
            'Fresh, sculpted floral arches, hanging garlands, and table centerpieces arranged with architectural balance.',
        },
        {
          title: 'Customized Event Themes',
          description:
            'Flexible aesthetic direction spanning royal receptions, serene Nikkah setups, vibrant Mehndis, and home gatherings.',
        },
        {
          title: 'Thoughtful Decoration Preparation',
          description:
            'Structured pre-event planning from initial moodboard alignment to cohesive setup before guests arrive.',
        },
      ],
    },
    process: {
      kicker: 'OUR DECORATION PROCESS',
      heading: 'From Initial Vision to Celebrated Space',
      subtitle:
        'A clear, calm four-step collaboration designed to bring your decoration concept together effortlessly.',
      steps: [
        {
          number: '01',
          title: 'Share Your Event Ideas',
          description:
            'Tell us about your ceremony, date, venue setting, and any visual references you love.',
        },
        {
          number: '02',
          title: 'Choose Your Decoration Style',
          description:
            'Align on your preferred aesthetic direction, floral palette, and focal stage or table styling.',
        },
        {
          number: '03',
          title: 'Finalize Your Design',
          description:
            'Confirm your tailored decoration layout, custom quotation, and preparation timeline.',
        },
        {
          number: '04',
          title: 'Enjoy Your Beautiful Celebration',
          description:
            'Step into a warmly illuminated, artfully decorated setting ready for your guests and memories.',
        },
      ],
    },
    packages: {
      kicker: 'DECORATION PACKAGES',
      heading: 'Curated Celebration Collections',
      subtitle: 'Tailored decoration tiers confirmed with transparent inclusions.',
      cta: 'Request a Custom Quote',
    },
    testimonials: {
      kicker: 'CLIENT WORDS',
      heading: 'Reflections from Celebrations We Styled',
    },
    faq: {
      kicker: 'FREQUENTLY ASKED QUESTIONS',
      heading: 'Planning Clarity & Common Questions',
      subtitle: 'Answers to help you prepare your decoration inquiry with confidence.',
    },
    contact: {
      kicker: 'GET IN TOUCH',
      heading: "Let's Decorate Your Next Celebration",
      subtitle:
        'Share your occasion date, venue details, and preferred aesthetic to begin shaping your decoration setup.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      addressLabel: 'Address',
      cityLabel: 'City & Service Areas',
      hoursLabel: 'Working Hours',
      emailLabel: 'Email',
      toBeConfirmed: 'To be confirmed by owner',
      chatWhatsApp: 'Chat on WhatsApp',
      callNow: 'Call Now',
      copyNumber: 'Copy Number',
      copyAddress: 'Copy Address',
      copiedToast: 'Copied to clipboard',
      qrTitle: 'WhatsApp Inquiry QR',
      qrSubtitle: 'Scan with your camera to open a pre-filled inquiry chat.',
      getDirections: 'Get Directions',
      pendingContactNote:
        'Direct WhatsApp chat, phone calling, QR code, and verified map directions will appear here as soon as the business contact number and address are confirmed.',
      followUs: 'Follow Our Channels',
    },
    footer: {
      quickNav: 'Navigation',
      servicesTitle: 'Decoration Focus',
      contactTitle: 'Contact & Details',
      closingUrdu: 'آپ کی خوشیوں کو خوبصورت انداز میں سجانا ہمارا مقصد ہے',
      rights: 'All rights reserved.',
      referenceDisclaimer: 'Showcase photographs are visual styling references.',
      inquireNow: 'Inquire on WhatsApp',
    },
    whatsapp: {
      floatingGreeting:
        "Assalam-o-Alaikum! Planning a beautiful event? Let's discuss your decoration ideas!",
      dismiss: 'Dismiss message',
      ariaOpen: 'Chat with RS Events on WhatsApp',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      services: 'خدمات',
      styles: 'اسٹائلز',
      portfolio: 'پورٹ فولیو',
      whyUs: 'ہمیں کیوں چنیں',
      contact: 'رابطہ',
      requestQuote: 'کوٹیشن حاصل کریں',
      menuOpen: 'مینو کھولیں',
      menuClose: 'مینو بند کریں',
    },
    hero: {
      eyebrow: 'ایونٹ ڈیکوریشن · تخلیقی اسٹائلنگ · یادگار تقریبات',
      headlinePrefix: 'خوبصورت ماحول۔',
      headlineHighlight: 'لازوال تقریبات۔',
      supportingText:
        'ہر خاص موقع خوبصورت تفصیلات کا مستحق ہے۔ آر ایس ایونٹس عام جگہوں کو تخلیقی سجاوٹ، نفیس اسٹائلنگ اور دلکش ڈیزائن کے ذریعے پُروقار تقریبات میں بدل دیتا ہے۔',
      urduAccent: 'ہر تقریب کو خوبصورتی سے سجائیں',
      exploreBtn: 'سجاوٹ دیکھیں',
      quoteBtn: 'کوٹیشن حاصل کریں',
      scrollLabel: 'مزید دیکھیں',
    },
    marquee: [
      'شادیاں',
      'مہندی',
      'مایوں',
      'نکاح',
      'منگنی',
      'سالگرہ',
      'استقبالیہ',
      'تقریبات',
    ],
    about: {
      kicker: 'آر ایس ایونٹس کا تعارف',
      heading: 'ہر تقریب خوبصورت ماحول کی مستحق ہے۔',
      p1: 'کوئی بھی تقریب اس وقت دلوں میں بس جاتی ہے جب اس کا ماحول موقع کی اہمیت اور گرمجوشی کا عکاس ہو۔ آر ایس ایونٹس میں ہر جگہ کو روشنی، توازن اور ثقافتی وقار کے ساتھ سجایا جاتا ہے۔',
      p2: 'شاہانہ شادی کے اسٹیج اور استقبالیہ کے پھولوں سے لے کر گھریلو تقریبات تک، ہماری توجہ خالصتاً معیاری ایونٹ ڈیکوریشن اور اسٹائلنگ پر مرکوز ہے۔',
      p3: 'منفرد تصورات، ہم آہنگ رنگوں اور باریک بینی سے کی گئی تیاری کے ساتھ ہم خالی ہالز اور لان کو خوشیوں کے خوبصورت مرکز میں ڈھال دیتے ہیں۔',
      pillars: [
        {
          title: 'منفرد تصورات',
          detail: 'آپ کی روایات، ہال کی گنجائش اور ذوق کے مطابق ڈیزائن۔',
        },
        {
          title: 'نفیس اسٹائلنگ',
          detail: 'متوازن پھول، نرم روشنیاں اور پُروقار آرائش۔',
        },
        {
          title: 'باریک بینی سے تیاری',
          detail: 'داخلی راستے سے اسٹیج اور میزوں تک مکمل ہم آہنگی۔',
        },
      ],
      cta: 'سجاوٹ کی منصوبہ بندی کریں',
    },
    services: {
      kicker: 'سجاوٹ کی خدمات',
      heading: 'ہر تقریب کے لیے نفیس اسٹائلنگ',
      subtitle:
        'ہماری توجہ صرف ایونٹ ڈیکوریشن، اسٹیج ڈیزائن اور پھولوں کی آرائش پر مرکوز ہے — آپ کی تقریب کے مزاج اور روایات کے عین مطابق۔',
      exploreBtn: 'تفصیل دیکھیں',
      quoteBtn: 'کوٹیشن حاصل کریں',
      showAll: 'تمام 15 خدمات دیکھیں',
      showFeatured: 'منتخب خدمات دیکھیں',
      modalHighlights: 'اہم خصوصیات',
      close: 'بند کریں',
    },
    styles: {
      kicker: 'خصوصی ڈیکوریشن اسٹائلز',
      heading: 'سجاوٹ کے چار نمایاں انداز',
      subtitle:
        'ہمارے تجویز کردہ ڈیکوریشن اسٹائلز دیکھیں — ہر انداز کو آپ کی تقریب اور ہال کے مطابق ڈھالا جا سکتا ہے۔',
      exploreBtn: 'اسٹائل دیکھیں',
      quoteBtn: 'کوٹیشن حاصل کریں',
      paletteLabel: 'رنگوں کا انتخاب',
      signatureElements: 'نمایاں عناصر',
    },
    planner: {
      kicker: 'ڈیکوریشن انکوائری پلانر',
      heading: 'اپنی تقریب کی تفصیلات ترتیب دیں',
      subtitle:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں، مکمل پیغام تیار کریں اور تاریخ اپنے کیلنڈر میں محفوظ کریں۔',
      stepOf: 'مرحلہ',
      previous: 'واپس',
      next: 'اگلا مرحلہ',
      saveDate: 'تاریخ محفوظ کریں (.ics)',
      copySummary: 'تفصیل کاپی کریں',
      copiedSummary: 'انکوائری کی تفصیل کاپی ہو گئی',
      sendWhatsApp: 'واٹس ایپ پر پیغام بھیجیں',
      ownerPendingNote:
        'کاروباری واٹس ایپ نمبر کی تصدیق کے بعد براہِ راست واٹس ایپ بٹن خودکار طور پر فعال ہو جائے گا۔ فی الحال آپ تفصیل کاپی یا تاریخ محفوظ کر سکتے ہیں۔',
      steps: {
        eventType: 'تقریب',
        eventDate: 'تاریخ',
        guestCount: 'مہمان',
        style: 'اسٹائل',
        details: 'تفصیلات',
      },
      stepTitles: [
        'اپنی تقریب کی نوعیت منتخب کریں',
        'تقریب کی تاریخ منتخب کریں',
        'مہمانوں کی متوقع تعداد',
        'پسندیدہ ڈیکوریشن اسٹائل منتخب کریں',
        'رابطے اور سجاوٹ کی تفصیلات درج کریں',
      ],
      eventTypes: [
        { value: 'Wedding', label: 'شادی' },
        { value: 'Mehndi', label: 'مہندی' },
        { value: 'Mayun', label: 'مایوں' },
        { value: 'Nikkah', label: 'نکاح' },
        { value: 'Barat', label: 'بارات' },
        { value: 'Walima', label: 'ولیمہ' },
        { value: 'Engagement', label: 'منگنی' },
        { value: 'Birthday', label: 'سالگرہ' },
        { value: 'Bridal Shower', label: 'برائیڈل شاور' },
        { value: 'Baby Shower', label: 'بے بی شاور' },
        { value: 'Other', label: 'دیگر' },
      ],
      guestCounts: [
        { value: 'Under 50', label: '50 سے کم' },
        { value: '50–100', label: '50 تا 100' },
        { value: '100–200', label: '100 تا 200' },
        { value: '200–400', label: '200 تا 400' },
        { value: '400–600', label: '400 تا 600' },
        { value: '600+', label: '600 سے زائد' },
        { value: 'Not decided yet', label: 'ابھی طے نہیں' },
      ],
      fields: {
        fullName: 'مکمل نام',
        fullNamePlaceholder: 'اپنا مکمل نام درج کریں',
        phone: 'فون / واٹس ایپ نمبر',
        phonePlaceholder: 'رابطہ نمبر درج کریں',
        cityVenue: 'شہر یا ہال کا نام',
        cityVenuePlaceholder: 'شہر، مارکی، ہوٹل یا گھر کا پتہ',
        requirements: 'سجاوٹ کی ضروریات',
        requirementsPlaceholder: 'اسٹیج کا انداز، پھولوں کے رنگ یا خاص ہدایات تحریر کریں...',
        inspiration: 'ریفرنس یا تصویر کا لنک (اختیاری)',
        inspirationPlaceholder: 'https://...',
      },
      validation: {
        selectEventType: 'براہ کرم تقریب کی نوعیت منتخب کریں۔',
        selectDate: 'براہ کرم کیلنڈر سے تاریخ منتخب کریں۔',
        selectGuests: 'براہ کرم مہمانوں کی متوقع تعداد منتخب کریں۔',
        selectStyle: 'براہ کرم ڈیکوریشن اسٹائل منتخب کریں۔',
        enterName: 'براہ کرم اپنا مکمل نام درج کریں۔',
        enterPhone: 'براہ کرم درست رابطہ نمبر درج کریں۔',
        enterCity: 'براہ کرم شہر یا تقریب کی جگہ درج کریں۔',
      },
      calendar: {
        months: [
          'جنوری',
          'فروری',
          'مارچ',
          'اپریل',
          'مئی',
          'جون',
          'جولائی',
          'اگست',
          'ستمبر',
          'اکتوبر',
          'نومبر',
          'دسمبر',
        ],
        weekdays: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
        selectedLabel: 'منتخب کردہ تاریخ',
        clear: 'تاریخ صاف کریں',
      },
    },
    portfolio: {
      kicker: 'ڈیکوریشن پورٹ فولیو',
      heading: 'بصری اسٹائلنگ کے تصورات',
      subtitle: 'اسٹیج، داخلی راستوں، پھولوں کی میز آرائش اور استقبالیہ کے تصورات ملاحظہ کریں۔',
      referenceNotice:
        'نوٹ: یہاں دکھائی گئی تصاویر سجاوٹ کے معیار اور جمالیاتی تصور کو واضح کرنے کے لیے بصری حوالہ جات ہیں۔',
      allCategories: 'تمام تصورات',
      requestCategoryQuote: 'اس کیٹیگری کے لیے کوٹیشن مانگیں',
      lightboxPrev: 'پچھلی تصویر',
      lightboxNext: 'اگلی تصویر',
      lightboxClose: 'بند کریں',
      categories: [
        { key: 'All', label: 'تمام' },
        { key: 'Wedding Stages', label: 'شادی اسٹیج' },
        { key: 'Mehndi', label: 'مہندی' },
        { key: 'Mayun', label: 'مایوں' },
        { key: 'Nikkah', label: 'نکاح' },
        { key: 'Barat', label: 'بارات' },
        { key: 'Walima', label: 'ولیمہ' },
        { key: 'Engagement', label: 'منگنی' },
        { key: 'Birthdays', label: 'سالگرہ' },
        { key: 'Floral Decoration', label: 'پھولوں کی سجاوٹ' },
        { key: 'Event Entrances', label: 'داخلی راستے' },
      ],
    },
    beforeAfter: {
      kicker: 'ہال کی تبدیلی',
      heading: 'خوبصورت انداز میں سجی جگہ کا حسن دیکھیں',
      subtitle: 'خالی ہال اور پھولوں سے سجی تقریب کا موازنہ کرنے کے لیے سلائیڈر کو حرکت دیں۔',
      dragHint: 'موازنہ کرنے کے لیے سلائیڈر گھسیٹیں یا تیر کے بٹن استعمال کریں',
    },
    whyUs: {
      kicker: 'آر ایس ایونٹس کیوں منتخب کریں',
      heading: 'نفاست، وقار اور باریک بینی کا امتزاج',
      subtitle: 'چھ بنیادی اصول جو ہماری ہر تقریب کی سجاوٹ اور اسٹائلنگ کی رہنمائی کرتے ہیں۔',
      points: [
        {
          title: 'تخلیقی سجاوٹ کے تصورات',
          description: 'یکسانیت سے پاک، بصری ہم آہنگی اور وقار پر مبنی منفرد اسٹیج اور ہال ڈیزائن۔',
        },
        {
          title: 'ذاتی ذوق کے مطابق اسٹائلنگ',
          description: 'آپ کی خاندانی روایات اور تقریب کی جگہ کے مطابق رنگوں اور نشستوں کا انتخاب۔',
        },
        {
          title: 'تفصیلات پر گہری نظر',
          description: 'شمعوں کی ترتیب، کپڑوں کی لچک، تناسب اور روشنی کے ہر زاویے پر مکمل توجہ۔',
        },
        {
          title: 'تازہ پھولوں کی دلکش آرائش',
          description: 'فنکارانہ توازن کے ساتھ سجائی گئی محرابیں، لڑیاں اور میزوں کے گلدستے۔',
        },
        {
          title: 'کسٹمائزڈ ایونٹ تھیمز',
          description: 'شاہانہ استقبالیہ، پُرسکون نکاح، رنگا رنگ مہندی اور گھریلو تقریبات کے لیے مخصوص انداز۔',
        },
        {
          title: 'منظم اور سوچی سمجھی تیاری',
          description: 'ابتدائی مشورے سے لے کر مہمانوں کی آمد سے قبل مکمل آرائش تک منظم عمل۔',
        },
      ],
    },
    process: {
      kicker: 'ہمارا طریقہ کار',
      heading: 'ابتدائی تصور سے خوبصورت تقریب تک',
      subtitle: 'آپ کی سجاوٹ کو آسانی اور اطمینان کے ساتھ حقیقت کا روپ دینے کے چار پُرسکون مراحل۔',
      steps: [
        {
          number: '01',
          title: 'اپنے خیالات شیئر کریں',
          description: 'تقریب کی نوعیت، تاریخ، جگہ اور اپنی پسند کے ریفرنس ہمارے ساتھ شیئر کریں۔',
        },
        {
          number: '02',
          title: 'ڈیکوریشن اسٹائل منتخب کریں',
          description: 'پسندیدہ رنگوں، پھولوں کے انداز اور اسٹیج یا میزوں کی آرائش کا انتخاب کریں۔',
        },
        {
          number: '03',
          title: 'ڈیزائن حتمی شکل دیں',
          description: 'اپنی جگہ کے مطابق حتمی خاکہ، کوٹیشن اور تیاری کا شیڈول طے کریں۔',
        },
        {
          number: '04',
          title: 'خوبصورت تقریب سے لطف اٹھائیں',
          description: 'نرم روشنیوں اور تازہ پھولوں سے سجی تقریب میں اپنے مہمانوں کا استقبال کریں۔',
        },
      ],
    },
    packages: {
      kicker: 'ڈیکوریشن پیکجز',
      heading: 'منتخب سجاوٹ پیکجز',
      subtitle: 'مالک کی تصدیق شدہ تفصیلات کے مطابق۔',
      cta: 'کسٹم کوٹیشن مانگیں',
    },
    testimonials: {
      kicker: 'کلائنٹس کی رائے',
      heading: 'ہماری سجاوٹ کے بارے میں تاثرات',
    },
    faq: {
      kicker: 'عمومی سوالات',
      heading: 'اہم معلومات اور سوالات کے جوابات',
      subtitle: 'اپنی تقریب کی سجاوٹ کے بارے میں بنیادی رہنمائی حاصل کریں۔',
    },
    contact: {
      kicker: 'رابطہ کریں',
      heading: 'آئیے آپ کی اگلی تقریب کو خوبصورتی سے سجائیں',
      subtitle: 'سجاوٹ کی تیاری شروع کرنے کے لیے اپنی تقریب کی تاریخ اور تفصیلات شیئر کریں۔',
      phoneLabel: 'فون',
      whatsappLabel: 'واٹس ایپ',
      addressLabel: 'پتہ',
      cityLabel: 'شہر اور سروس ایریاز',
      hoursLabel: 'اوقات کار',
      emailLabel: 'ای میل',
      toBeConfirmed: 'مالک کی جانب سے تصدیق باقی ہے',
      chatWhatsApp: 'واٹس ایپ پر بات کریں',
      callNow: 'ابھی کال کریں',
      copyNumber: 'نمبر کاپی کریں',
      copyAddress: 'پتہ کاپی کریں',
      copiedToast: 'کلپ بورڈ پر کاپی ہو گیا',
      qrTitle: 'واٹس ایپ کیو آر کوڈ',
      qrSubtitle: 'فوری انکوائری چیٹ کھولنے کے لیے کیمرے سے اسکین کریں۔',
      getDirections: 'راستہ دیکھیں',
      pendingContactNote:
        'فون نمبر اور پتہ کی تصدیق کے بعد براہِ راست واٹس ایپ چیٹ، کال بٹن، کیو آر کوڈ اور نقشے کی سہولت یہاں ظاہر ہو جائے گی۔',
      followUs: 'سوشل میڈیا',
    },
    footer: {
      quickNav: 'فوری لنکس',
      servicesTitle: 'سجاوٹ کی اقسام',
      contactTitle: 'رابطہ و تفصیلات',
      closingUrdu: 'آپ کی خوشیوں کو خوبصورت انداز میں سجانا ہمارا مقصد ہے',
      rights: 'جملہ حقوق محفوظ ہیں۔',
      referenceDisclaimer: 'نمائشی تصاویر سجاوٹ کے بصری تصورات کی عکاسی کرتی ہیں۔',
      inquireNow: 'واٹس ایپ پر رابطہ',
    },
    whatsapp: {
      floatingGreeting:
        'السلام علیکم! کیا آپ کسی خوبصورت تقریب کی منصوبہ بندی کر رہے ہیں؟ آئیے سجاوٹ کے آئیڈیاز پر بات کریں!',
      dismiss: 'پیغام بند کریں',
      ariaOpen: 'آر ایس ایونٹس سے واٹس ایپ پر بات کریں',
    },
  },
};
