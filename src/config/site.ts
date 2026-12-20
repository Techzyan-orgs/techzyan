import { DemonstrationProject } from '@/types';

/**
 * =========================================================================
 * CORE BASE STUDIO VARIABLES (Single Point of Declaration)
 * =========================================================================
 * Change the phone number, email, or domain once here, and the entire website
 * (display texts, tel links, WhatsApp links, and forms) updates automatically!
 */
const COUNTRY_CODE = "+91";
const PHONE_NUMBER = "7439303013";
const PRIMARY_EMAIL = "contact@techzyan.org";
const SITE_DOMAIN = "https://techzyan.org";

// Derived phone strings (computed automatically)
const PHONE_CLEAN = `${COUNTRY_CODE.replace('+', '')}${PHONE_NUMBER}`; // "917439303013"
const PHONE_RAW = `${COUNTRY_CODE}${PHONE_NUMBER}`; // "+917439303013"
const PHONE_DISPLAY = `${COUNTRY_CODE}-${PHONE_NUMBER}`; // "+91-7439303013"

export const siteConfig = {
  name: "Techzyan",
  legalName: "Techzyan Technical Studio",
  tagline: "Websites & IT solutions that work for your business.",
  description: "Techzyan is a premium specialist technical studio based in Kolkata, India. We partner with businesses, healthcare professionals, educators, and cultural organizations to build high-performance websites and bespoke digital solutions.",
  url: SITE_DOMAIN,
  ogImage: `${SITE_DOMAIN}/og-image.jpg`,
  foundingYear: 2024,

  location: {
    city: "Kolkata",
    state: "West Bengal",
    country: "India",
    postalCode: "700059",
    fullAddress: "Baguiati, Kolkata, West Bengal 700059, India",
    regionServed: ["Kolkata", "Howrah", "Salt Lake", "New Town", "West Bengal", "India", "Global"],
    latitude: "22.6225",
    longitude: "88.4289",
  },

  contact: {
    email: PRIMARY_EMAIL,
    phoneDisplay: PHONE_DISPLAY,
    phoneRaw: PHONE_RAW,
    whatsappDisplay: PHONE_DISPLAY,
    whatsappNumber: PHONE_CLEAN,
    whatsappLink: `https://wa.me/${PHONE_CLEAN}?text=Hi%20Techzyan%2C%20I%20would%20like%20to%20discuss%20a%20digital%20project.`,
    operatingHours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
    responseGuarantee: "Direct response within 24 business hours",
  },

  socials: {
    linkedin: "https://linkedin.com/company/techzyan",
    github: "https://github.com/techzyan",
    twitter: "https://twitter.com/techzyan",
  },

  status: {
    acceptingProjects: true,
    currentSlot: "Accepting select projects for Q3/Q4 2026",
    typicalTurnaround: "10 – 20 business days for standard projects",
  },

  durgaPuja: {
    title: "Durga Puja Digital Infrastructure",
    tagline: "Digital Excellence for Heritage & Sarbojanin Festivals",
    audioPath: "/audio/dhaak.mp3",
    idolImagePath: "/images/durga-idol.png",
  },

  nav: [
    { label: "Solutions", href: "/solutions" },
    { label: "Who We Help", href: "/who-we-help" },
    { label: "Durga Puja", href: "/solutions/durga-puja", isSpecial: true },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  footer: {
    solutions: [
      { label: "Business Websites", href: "/solutions#business-websites" },
      { label: "Doctor & Clinic Platforms", href: "/solutions#healthcare-doctor-websites" },
      { label: "Tutor & Academic Portals", href: "/solutions#education-tutor-websites" },
      { label: "Custom Appointment Tools", href: "/solutions#appointment-booking-systems" },
      { label: "Student Inquiry Systems", href: "/solutions#student-inquiry-management" },
      { label: "Durga Puja Platform", href: "/solutions/durga-puja", isSpecial: true },
    ],
    whoWeHelp: [
      { label: "Doctors & Healthcare", href: "/who-we-help#doctors-healthcare" },
      { label: "Private Tutors & Mentors", href: "/who-we-help#tutors-educators" },
      { label: "Growing Businesses", href: "/who-we-help#local-businesses" },
      { label: "Educational Institutes", href: "/who-we-help#educational-institutes" },
      { label: "Durga Puja Committees", href: "/who-we-help#durga-puja-committees" },
      { label: "Demonstration Portfolio", href: "/work" },
    ],
  },

  helpers: {
    getWhatsAppUrl: (message: string) =>
      `https://wa.me/${PHONE_CLEAN}?text=${encodeURIComponent(message)}`,
    getTelUrl: () => `tel:${PHONE_RAW}`,
    getMailtoUrl: (subject?: string, body?: string) => {
      const params = new URLSearchParams();
      if (subject) params.append('subject', subject);
      if (body) params.append('body', body);
      const query = params.toString();
      return `mailto:${PRIMARY_EMAIL}${query ? `?${query}` : ''}`;
    },
  },

  /**
   * =========================================================================
   * DEMONSTRATION & LIVE PROJECTS (Centralized)
   * =========================================================================
   */
  demonstrations: [
    {
      id: 'dr-aranya-sen',
      title: 'Dr. Aranya Sen — Neurologist & Clinic Platform',
      shortTitle: 'Neurology Clinic & OPD Booking',
      category: 'Healthcare & Clinical Practice',
      clientType: 'Doctor / Specialist Clinic',
      badge: 'Demo',
      demoUrl: 'https://demo-dr-aranya-sen-clinic.vercel.app',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
      summary: 'A fast, reassuring clinical portal with 3-step appointment triage, live OPD chamber timings, and instant WhatsApp confirmations.',
      problemSolved: 'The clinic receptionist was overwhelmed with 60+ repetitive calls every day asking for chamber timings, consultation fees, and rescheduling.',
      engineeredSolution: 'Built a calm, patient-friendly portal with a 3-step symptom-aware appointment booking system, chamber timing indicator, and direct WhatsApp routing.',
      keyFeatures: [
        '3-Step Symptom-Aware Appointment Triage Flow',
        'Real-time OPD Chamber Timing & Status Indicator',
        'Prescription Upload & Pre-Consultation Notes',
        'Instant Patient Directions with Parking & Landmark Guide',
        'One-tap Emergency Referral Contact Route'
      ],
      mockData: {
        heroHeadline: 'Specialist Neurological Care with Structured Clinical Consultations',
        heroSubheadline: 'Chamber appointments at Park Circus & Deshapriya Park, Kolkata.',
        metrics: [
          { label: 'Booking Time', value: '< 45 seconds' },
          { label: 'Reception Call Reduction', value: '70% less load' },
          { label: 'Mobile Speed', value: 'Sub-second on 4G' }
        ],
        uiHighlights: [
          'South vs Central Kolkata Chamber Switcher',
          'Morning & Evening Slot Filter',
          'Pre-consultation Symptom Checklist'
        ]
      }
    },
    {
      id: 'subhashish-banerjee-tutor',
      title: 'Prof. Subhashish Banerjee — Physics & Mathematics Tutor',
      shortTitle: 'Senior Academic Mentor & Board Guidance',
      category: 'Education & Independent Mentorship',
      clientType: 'Senior Educator / Academic Mentor',
      badge: 'Demo',
      demoUrl: 'https://demo-tutor-subhashish-banerjee.vercel.app',
      hasLiveSite: true,
      thumbnailImage: '/images/subhashish-tutor.jpg',
      summary: '16+ years of dedicated academic mentorship for ICSE, ISC, and CBSE students (Classes 9–12) with small 8-student batches and diagnostic feedback.',
      problemSolved: 'Managing student inquiries across Class 9–12 ICSE, ISC, and CBSE boards was causing lost WhatsApp messages and confusion regarding batch capacity.',
      engineeredSolution: 'Engineered an academic portal featuring curriculum roadmaps, small batch vacancy indicators, and parent diagnostic feedback tracking.',
      keyFeatures: [
        'Curriculum Roadmap for ICSE, ISC, and CBSE (Classes 9–12)',
        'Small 8-Student Batch Vacancy & Schedule Indicator',
        'Bi-Weekly Parent Diagnostic Feedback System',
        'Past Student Board Exam Results & Merit List',
        'Direct WhatsApp & Consultation Routing'
      ],
      mockData: {
        heroHeadline: 'Rigorous Physics & Mathematics Mentorship for Board Excellence',
        heroSubheadline: 'Ballygunge South Kolkata batches + Diagnostic Feedback.',
        metrics: [
          { label: 'Batch Size', value: 'Max 8 Students' },
          { label: 'Parent Feedback', value: 'Bi-Weekly' },
          { label: 'Experience', value: '16+ Years' }
        ],
        uiHighlights: [
          'Interactive Class & Board Filter',
          'Small Batch Capacity Matrix',
          'Direct Inquire for Batch Quick Action'
        ]
      }
    },
    {
      id: 'xyz-ladies-tailors',
      title: 'XYZ Ladies Tailors',
      shortTitle: 'Bespoke Ladies Tailoring & Style Lookbook',
      category: 'Retail & Custom Ladies Tailoring',
      clientType: 'Ladies Tailor / Custom Atelier',
      badge: 'Demo',
      demoUrl: 'https://demo-xyz-ladies-tailor.vercel.app',
      hasLiveSite: true,
      thumbnailImage: '/images/ladies_tailor.jpg',
      summary: 'An editorial digital lookbook with visual measurement guide and private consultation booking for bespoke ladies tailoring.',
      problemSolved: 'A well-established ladies tailoring atelier wanted to reach modern clients across Kolkata with digital lookbooks, neckline/sleeve designs, and fitting appointments.',
      engineeredSolution: 'Designed an elegant digital boutique featuring fabric lookbooks, illustrated measurement walkthroughs, custom blouse/kurti pattern previews, and a private fitting booking system.',
      keyFeatures: [
        'High-Resolution Editorial Fabric & Ladies Styling Lookbook',
        'Interactive Self-Measurement Visual Walkthrough',
        'Bespoke Trial & Fitting Appointment Scheduler',
        'Custom Pattern & Cut Previewer (Blouse, Kurti, Lehenga, Gown)',
        'Direct Master Tailor WhatsApp Consultation Link'
      ],
      mockData: {
        heroHeadline: 'Masterful Custom Ladies Tailoring & Bespoke Styling in Kolkata',
        heroSubheadline: 'Bespoke blouses, designer kurtis, ethnic suits, and handcrafted bridal wear.',
        metrics: [
          { label: 'Client Engagement', value: 'High Visual Retention' },
          { label: 'Booking Friction', value: 'Reduced by 60%' },
          { label: 'Mobile Load Time', value: '0.4s instant paint' }
        ],
        uiHighlights: [
          'Fabric Swatch & Embroidery Selector',
          'Neckline & Sleeve Silhouette Previewer',
          'Private Trial Slot Picker'
        ]
      }
    },
    {
      id: 'stoic-mens-salon',
      title: "Stoic Men's Salon — Fine Barbering & Luxury Grooming",
      shortTitle: "Fine Barbering & Grooming Atelier",
      category: 'Personal Care & Luxury Grooming',
      clientType: "Men's Luxury Salon / Barber Atelier",
      badge: 'Demo',
      demoUrl: 'https://demo-mens-salon.vercel.app',
      hasLiveSite: true,
      thumbnailImage: '/images/stoic-mens-salon.jpg',
      summary: 'A private luxury gentlemen’s grooming lounge on Ballygunge Circular Road featuring master Japanese scissor work, classic hot-towel shaves, and private acoustic suites.',
      problemSolved: 'High-end grooming studios struggle with client walk-in crowding, lost WhatsApp bookings, and communicating their private suite hygiene standards.',
      engineeredSolution: 'Engineered an opulent, dark-mode barbering portal featuring transparent service menus, private acoustic suite walkthroughs, and direct WhatsApp appointment routing.',
      keyFeatures: [
        'Private Soundproof Acoustic Grooming Suites in Ballygunge',
        'Master Japanese Scissor Work & Traditional Hot-Towel Shaving Menu',
        'Transparent Service Tariff with Real-Time Duration Estimates',
        '100% Hospital-Grade Autoclaved Instrument Hygiene Guarantee',
        'Direct WhatsApp & Instant Appointment Scheduling Pipeline'
      ],
      mockData: {
        heroHeadline: "Kolkata's Premier Private Luxury Men's Salon",
        heroSubheadline: 'Private acoustic suites at Ballygunge Circular Road, Kolkata.',
        metrics: [
          { label: 'Suite Silence', value: 'Double-Glazed Acoustic' },
          { label: 'Hygiene Standard', value: '100% Autoclaved' },
          { label: 'Master Craft', value: 'Japanese Scissor Work' }
        ],
        uiHighlights: [
          'Private Acoustic Suite Gallery',
          'Interactive Service & Treatment Menu',
          'Direct WhatsApp Appointment Webhook'
        ]
      }
    },
    {
      id: 'roop-katha-salon',
      title: 'Roop Katha — Luxury Beauty Salon & Bridal Studio',
      shortTitle: 'Luxury Bridal Studio & Beauty Atelier',
      category: 'Bridal Artistry & Luxury Salon',
      clientType: 'Luxury Beauty Salon / Bridal Studio',
      badge: 'Demo',
      demoUrl: 'https://demo-beauty-parlour-sage.vercel.app',
      hasLiveSite: true,
      thumbnailImage: '/images/roop-katha-salon.jpg',
      summary: 'An opulent Bengali luxury salon and bridal studio on Ballygunge Circular Road combining century-old Bengal botanical rituals, handcrafted Chandan art, and French skincare science.',
      problemSolved: 'Bridal makeup studios face massive phone fatigue handling package queries, pricing disputes, and lack of visual transparency for high-ticket wedding looks.',
      engineeredSolution: 'Constructed a sensory luxury bridal platform featuring 3 signature mood editions (Rajbari Heritage, L’Aura Parisienne, Bengal Nocturne), interactive custom package estimators, and private suite tours.',
      keyFeatures: [
        'Signature Mood Edition Lookbooks: Rajbari Heritage, L’Aura & Bengal Nocturne',
        'Freehand Chandan Brow Artistry & 24-Hr Humidity-Lock Airbrush Canvas',
        'Interactive Custom Package Duration & Tariff Estimator',
        'The Ballygunge Estate Private Soundproof Bridal Suites',
        'Hospital-Grade Sterile Cassettes & Bengal Botanical Distillates'
      ],
      mockData: {
        heroHeadline: 'Where Century-Old Bengal Botanical Traditions Meet Haute Skincare',
        heroSubheadline: 'Bespoke bridal styling & luxury beauty rituals at Ballygunge, Kolkata.',
        metrics: [
          { label: 'Bridal Transformation', value: '300-Min Ritual' },
          { label: 'Botanical Grade', value: 'Certified Organic' },
          { label: 'Vanity Lighting', value: 'Calibrated 5000K' }
        ],
        uiHighlights: [
          'Signature Mood Lookbook Switcher',
          'Custom Package Price Calculator',
          'Ballygunge Estate Suite Showcase'
        ]
      }
    },
    {
      id: 'titan-athletic-club',
      title: 'Titan Athletic Club — Premium Gym & Performance Center',
      shortTitle: 'Performance Arena & Multi-Branch Fitness',
      category: 'Fitness & Athletic Centers',
      clientType: 'Premium Gym & Performance Club',
      badge: 'Demo',
      demoUrl: 'https://titan-gym-demo-ashy.vercel.app',
      hasLiveSite: true,
      thumbnailImage: '/images/titan-athletic-club.jpg',
      summary: 'Metropolis flagship arena featuring Olympic barbell platforms, official Hyrox tracks, Zumba dance parties, contrast recovery spas, and unified multi-branch access.',
      problemSolved: 'Multi-location fitness clubs lose prospective members due to fragmented membership cards, confusing program tiers, and static facility tours.',
      engineeredSolution: 'Engineered a high-energy, cinematic fitness hub featuring interactive before/after transformation comparison sliders, tiered membership calculators, and multi-arena program directories.',
      keyFeatures: [
        'Olympic Barbell Lifting Platforms (Eleiko/Rogue) & Official Hyrox Track',
        'Interactive Before & After Member Transformation Comparison Sliders',
        'Single Unified Subscription Pass across 4 Regional Arenas',
        'Contrast Therapy Spas with Cold Plunge & Finnish Infrared Saunas',
        'Zumba Dance Fitness & Metabolic HIIT Conditioning Schedules'
      ],
      mockData: {
        heroHeadline: 'Where Relentless Iron Meets Unstoppable Humans',
        heroSubheadline: 'Metropolis flagship athletic arenas, Hyrox tracks & contrast recovery spas.',
        metrics: [
          { label: 'Heritage', value: '14+ Years' },
          { label: 'Active Athletes', value: '25,000+' },
          { label: 'Arenas', value: '4 Regional Clubs' }
        ],
        uiHighlights: [
          'Interactive Transformation Sliders',
          'Tiered Membership Architecture',
          'Multi-Branch Arena Explorer'
        ]
      }
    },
    {
      id: 'philomath-computer-classes',
      title: 'Philomath Computer Classes',
      shortTitle: 'ICSE, ISC & CBSE Computer Science Portal',
      category: 'Education & Computer Science Mentorship',
      clientType: 'Computer Training Academy / Academic Guidance',
      badge: 'Live Website',
      demoUrl: 'https://philomath.co.in',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
      summary: 'A comprehensive academic portal for ICSE, ISC, and CBSE Computer Science students featuring concept-based curricula, printed notes support, and star achiever board results.',
      problemSolved: 'Students and parents across Kolkata needed structured guidance for ICSE/ISC Java and CBSE Python, along with transparent board results, notes support, and direct contact.',
      engineeredSolution: 'Built a high-performance, mobile-first academic platform showcasing Class 8-12 curricula (Java, Python, Digital Electronics, Data Structures), chapterwise printed notes system, and a star achiever board showcase.',
      keyFeatures: [
        'ICSE Computer Applications (Classes VIII – X) with Java & Logic Building',
        'ISC Computer Science (Classes XI & XII) with Digital Electronics & Data Structures',
        'CBSE Computer Science (Classes XI & XII) with Python Focus',
        'Star Achievers & Board Toppers Showcase (100/100 in ICSE Computer Applications)',
        'Concept-Based Learning, Printed Notes & Consistent Practice System'
      ],
      mockData: {
        heroHeadline: 'Quality Computer Education for a Bright Future',
        heroSubheadline: 'Expert guidance for ICSE, ISC and CBSE Computer Science students in Kolkata.',
        metrics: [
          { label: 'Top ICSE Score', value: '100 / 100' },
          { label: 'Curricula Covered', value: 'ICSE, ISC & CBSE' },
          { label: 'Core Tech Focus', value: 'Java, Python & Electronics' }
        ],
        uiHighlights: [
          'Concept-Based Learning & Printed Study Materials',
          'Classes VIII to XII Structured Tracks',
          'Star Achievers Board Marks Showcase'
        ]
      }
    },
    {
      id: 'baruipur-bhattacharyapara-puja',
      title: 'Baruipur Bhattacharyapara Durga Puja',
      shortTitle: '50th Golden Jubilee 2026 Official Festival Portal',
      category: 'Cultural & Community Organizations',
      clientType: 'Durga Puja & Cultural Committee',
      badge: 'Live Website',
      demoUrl: 'https://baruipurbhattacharyaparapujo.info',
      hasLiveSite: true,
      thumbnailImage: '/images/baruipur-durga-puja.jpg',
      summary: 'Official digital platform for the 50th Golden Jubilee celebration featuring theme ‘Anubhuti’ (অনুভূতি), sponsorship packages, and route guide for 150,000+ visitors.',
      problemSolved: 'The committee needed a dignified digital medium to present corporate sponsorship packages and assist 150,000+ festival visitors with live pandal routes.',
      engineeredSolution: 'Constructed a festival portal featuring the theme art tribute, sponsorship packages deck, 5-day puja timings, and transit navigation for Baruipur.',
      keyFeatures: [
        '50th Golden Jubilee Theme ‘Anubhuti’ (অনুভূতি) Showcase',
        'Interactive Corporate Sponsorship Packages & Media Reach',
        'Festival Timetable (Sasthi to Dashami) with Anjali Timings',
        'Transit Navigation with Nearest Train & Parking Route Guide',
        'Emergency & Volunteer Contact Directory'
      ],
      mockData: {
        heroHeadline: 'Celebrating 50 Years of Golden Jubilee, Art & Devotion',
        heroSubheadline: 'Official Digital Guide & Sponsorship Suite for Theme Anubhuti.',
        metrics: [
          { label: 'Visitors', value: '150,000+' },
          { label: 'Celebration', value: '50th Jubilee' },
          { label: 'Theme', value: 'Anubhuti' }
        ],
        uiHighlights: [
          'Theme Anubhuti Art Philosophy Showcase',
          'Corporate Sponsorship Deck & Tiers',
          'Baruipur Station & Pandal Route Map'
        ]
      }
    },
    {
      id: 'sms-buddy',
      title: 'SMS Buddy — Puja Donation & Receipt Dispatch App',
      shortTitle: 'Native Android Donation & SMS Receipt App',
      category: 'Cultural & Community Organizations',
      clientType: 'Housing Society / Durga Puja Committee',
      badge: 'Live Application',
      demoUrl: '#details',
      hasLiveSite: false,
      thumbnailImage: '/images/sms-buddy-banner.jpg',
      summary: 'A native Android application engineered for Swaranika Abasan Puja Committee to digitize festival donation collections, eliminate paper receipt books, and dispatch automated SMS receipts with food tokens directly to residents.',
      problemSolved: 'Swaranika Abasan Puja Committee previously relied on manual paper receipt books to collect Durga Puja subscriptions across hundreds of housing society flats. This led to high printing costs, slow manual record-keeping, misplaced food token slips, and lack of real-time collection data.',
      engineeredSolution: 'Engineered a purpose-built native Android application utilizing Android SmsManager multipart messaging, instant input validation, payment mode tagging (Cash, Online, Bank Transfer), automated sequential bill numbering, and digital lunch coupon allocations—dispatching immediate SMS receipts directly to residents with zero recurring third-party SMS gateway costs.',
      keyFeatures: [
        'Automated Multipart SMS Receipt Generation via Native Android SmsManager',
        'Structured Resident Profile (Salutation, Name, Flat Number, 10-Digit Mobile Number)',
        'Payment Mode Tracking (Cash, Online UPI, Bank Transfer) with Sequential Bill Numbers',
        'Direct Food & Bhog Token Allocation embedded into resident SMS confirmations',
        'Real-time Input Validation & SMS Preview Confirmation Dialog before dispatch',
        'BroadcastReceiver Callbacks for Sent and Delivered SMS Delivery Tracking'
      ],
      mockData: {
        heroHeadline: 'Digitizing Puja Subscription Collections with Instant SMS Receipts',
        heroSubheadline: 'Engineered for Swaranika Abasan Puja Committee (Swaranika Cooperative Housing Society Ltd).',
        metrics: [
          { label: 'Paper Slips Used', value: 'Zero (100% Digital)' },
          { label: 'SMS Dispatch Speed', value: '< 3 Seconds' },
          { label: 'Cost Reduction', value: 'Substantial Savings' }
        ],
        uiHighlights: [
          'Material3 Outlined Form with Error Validations',
          'Integrated Bhog & Lunch Coupon Tracking',
          'BroadcastReceiver Sent/Delivered Status Tracking'
        ]
      }
    },
    {
      id: 'bengal-odyssey',
      title: 'Bengal Odyssey — Tours & Travels',
      shortTitle: 'Curated Bengal Tours & Travel Booking',
      category: 'Travel & Tourism',
      clientType: 'Tour Operator / Travel Agency',
      badge: 'Demo',
      demoUrl: 'https://demo-bengal-odyssey.vercel.app/',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=800&q=80',
      summary: 'A travel portal showcasing curated Bengal tour packages, itineraries, and quick WhatsApp-based trip enquiries.',
      problemSolved: 'Travel agencies lose leads when package details, pricing and itineraries are scattered across phone calls and chat messages.',
      engineeredSolution: 'Built a visual tour catalogue with clear itineraries, package highlights, and direct enquiry routing.',
      keyFeatures: ['Curated Tour Package Catalogue', 'Day-wise Itinerary Breakdown', 'Destination Photo Galleries', 'Direct WhatsApp Trip Enquiry'],
      mockData: {
        heroHeadline: 'Discover the Soul of Bengal',
        heroSubheadline: 'Curated tours from the hills to the Sundarbans.',
        metrics: [{ label: 'Enquiry Time', value: '< 1 minute' }, { label: 'Mobile Speed', value: 'Sub-second on 4G' }],
        uiHighlights: ['Package Filter', 'Itinerary Timeline', 'Quick Enquiry Button']
      }
    },
    {
      id: 'boshonkatha-boutique',
      title: 'Boshonkatha Boutique',
      shortTitle: 'Ethnic Fashion Boutique Showcase',
      category: 'Retail & Fashion Boutique',
      clientType: 'Fashion Boutique',
      badge: 'Demo',
      demoUrl: 'https://demo-boshonkatha-boutique.vercel.app',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      summary: 'An elegant online showcase for sarees and ethnic wear collections with direct order enquiries.',
      problemSolved: 'Boutiques relying only on social media struggle to present collections in an organised, trustworthy way.',
      engineeredSolution: 'Designed a collection-first storefront with categories, product highlights, and WhatsApp ordering.',
      keyFeatures: ['Collection & Category Showcase', 'Product Highlight Cards', 'Direct WhatsApp Ordering', 'Store Location & Contact'],
      mockData: {
        heroHeadline: 'Timeless Ethnic Elegance',
        heroSubheadline: 'Handpicked sarees and ethnic wear collections.',
        metrics: [{ label: 'Order Friction', value: 'Reduced' }, { label: 'Mobile Speed', value: 'Sub-second on 4G' }],
        uiHighlights: ['Collection Grid', 'Product Detail View', 'Order Enquiry Button']
      }
    },
    {
      id: 'tastylicious-cakes',
      title: 'Tastylicious Cakes',
      shortTitle: 'Custom Cakes & Bakery Ordering',
      category: 'Food & Bakery',
      clientType: 'Home Bakery / Cake Studio',
      badge: 'Demo',
      demoUrl: 'https://demo-tastylicious-cakes.vercel.app',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      summary: 'A delightful bakery site featuring cake menus, custom celebration orders, and quick WhatsApp booking.',
      problemSolved: 'Custom cake orders get lost in long chat threads with unclear flavours, sizes and delivery dates.',
      engineeredSolution: 'Built a menu-driven bakery site with flavour showcases and structured custom order enquiries.',
      keyFeatures: ['Cake & Dessert Menu Showcase', 'Custom Celebration Cake Enquiries', 'Flavour & Size Highlights', 'Direct WhatsApp Ordering'],
      mockData: {
        heroHeadline: 'Freshly Baked Happiness',
        heroSubheadline: 'Custom cakes for every celebration.',
        metrics: [{ label: 'Order Time', value: '< 1 minute' }, { label: 'Mobile Speed', value: 'Sub-second on 4G' }],
        uiHighlights: ['Menu Gallery', 'Custom Order Flow', 'WhatsApp Button']
      }
    },
    {
      id: 'floresta-restaurant',
      title: 'Floresta Restaurant',
      shortTitle: 'Restaurant Website',
      category: 'Food & Hospitality',
      clientType: 'Restaurant',
      badge: 'Live Website',
      demoUrl: 'https://florestarestaurant.com',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      summary: 'A live restaurant website presenting the menu, ambience, and easy contact and reservation options.',
      problemSolved: 'The restaurant needed a professional online presence so diners could find the menu, location and contact details easily.',
      engineeredSolution: 'Delivered a fast, mobile-first website with menu showcase, gallery, and direct contact routes.',
      keyFeatures: ['Menu Showcase', 'Ambience Gallery', 'Location & Directions', 'Direct Call & WhatsApp Contact'],
      mockData: {
        heroHeadline: 'Floresta Restaurant',
        heroSubheadline: 'Great food, warm ambience.',
        metrics: [{ label: 'Status', value: 'Live' }, { label: 'Mobile Speed', value: 'Sub-second on 4G' }],
        uiHighlights: ['Menu Section', 'Gallery', 'Contact Section']
      }
    },
    {
      id: 'floresta-guest-house',
      title: 'Floresta Guest House',
      shortTitle: 'Guest House Website',
      category: 'Hospitality & Stays',
      clientType: 'Guest House',
      badge: 'Live Website',
      demoUrl: 'https://www.florestaguesthouse.com',
      hasLiveSite: true,
      thumbnailImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      summary: 'A live guest house website showcasing rooms, amenities, and direct booking enquiries.',
      problemSolved: 'The guest house needed to present rooms and amenities clearly and receive bookings directly.',
      engineeredSolution: 'Delivered a clean, mobile-first website with room showcases, amenities and direct enquiry routes.',
      keyFeatures: ['Room Showcase', 'Amenities Overview', 'Location & Directions', 'Direct Booking Enquiry'],
      mockData: {
        heroHeadline: 'Floresta Guest House',
        heroSubheadline: 'Comfortable stays, warm hospitality.',
        metrics: [{ label: 'Status', value: 'Live' }, { label: 'Mobile Speed', value: 'Sub-second on 4G' }],
        uiHighlights: ['Rooms Gallery', 'Amenities', 'Booking Enquiry']
      }
    },
  ] as DemonstrationProject[],
};
