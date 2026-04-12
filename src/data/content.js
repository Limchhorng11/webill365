// Centralized content for WeBill365 Landing Page
// Prep for future i18n / multi-language support (EN, KH, CN)

export const content = {
  nav: {
    signIn: 'Sign in',
    startNow: 'Start Now',
    languages: [
      { code: 'en', label: 'EN', flag: '/assets/flags/en.svg' },
      { code: 'kh', label: 'KH', flag: '/assets/flags/kh.svg' },
      { code: 'cn', label: 'CN', flag: '/assets/flags/cn.svg' },
    ],
  },

  hero: {
    badge: 'Pay and collect in style',
    headline: 'Perfect solution\nfor billing & collection',
    cta: {
      primary: 'Book a Demo',
      secondary: 'Start for Free',
    },
  },

  valueProposition: {
    headline: 'Bill out to customers and collect payments easily',
    highlightWords: ['easily', 'fast'],
    forBusiness: {
      title: 'For Business',
      description:
        'Assign virtual accounts to customers, create and send bills to them then track their payments from any banks. In bulk.',
    },
    forCustomer: {
      title: 'For Customer',
      description:
        'Get paid faster through virtual account. Eliminating customer ID or any complex traditional referral numbers. Simplified KHQR scan payment process.',
    },
  },

  billDelivery: {
    headline: 'Variety of options to send bills to your customers',
    methods: [
      {
        icon: 'MessageSquare',
        title: 'SMS',
        description: 'Send bill notifications directly to your customers via SMS',
      },
      {
        icon: 'Mail',
        title: 'Email',
        description: 'Deliver detailed bills and invoices through email',
      },
      {
        icon: 'Send',
        title: 'Telegram',
        description: 'Reach customers instantly through Telegram chatbot alerts',
      },
    ],
  },

  accessAnywhere: {
    headline: 'Forget where you are, bill at any places,',
    highlightWord: 'any time',
    browser: {
      title: 'Browser Dashboard',
      description:
        'Manage customers, bills, and payments from your browser. Full-featured management dashboard accessible from any computer.',
    },
    mobile: {
      title: 'Mobile App',
      description:
        'Take your billing on the go with our mobile application. Available on iOS and Android.',
    },
  },

  industries: {
    headline: 'Variety of industries that all love',
    highlightWord: 'WeBill365',
    list: [
      { icon: 'Landmark', label: 'Finance' },
      { icon: 'GraduationCap', label: 'Education' },
      { icon: 'Building2', label: 'Real Estate' },
      { icon: 'Radio', label: 'Telecom' },
      { icon: 'Calculator', label: 'Accounting' },
    ],
  },

  pricing: {
    headline: 'Choose the',
    highlightWord: 'right plan',
    subHeadline: 'that fits your business',
    plans: [
      {
        name: 'Basic',
        price: 'Free',
        period: '7 days trial',
        target: 'For Starter',
        features: [
          'Up to 50 bills/month',
          'SMS: $0.06 per message',
          'Email delivery included',
          'Telegram alerts included',
          'App push notifications',
        ],
        cta: "Let's Talk",
        popular: false,
      },
      {
        name: 'Standard',
        price: '$49',
        period: '/month',
        target: 'Best for Small Business',
        features: [
          'Up to 100 bills/month',
          'SMS: $0.06 per message',
          'Email delivery included',
          'Telegram alerts included',
          'App push notifications',
          'Priority support',
        ],
        cta: "Let's Talk",
        popular: true,
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        target: '1,000+ bills/month',
        features: [
          'Unlimited bills',
          'Custom SMS pricing',
          'All delivery channels',
          'Dedicated account manager',
          'API access',
          'Custom integrations',
        ],
        cta: 'Contact Us',
        popular: false,
      },
    ],
  },

  ctaBanner: {
    headline: 'Ready to',
    highlightWord: 'start?',
    description:
      'Join hundreds of businesses using WeBill365 to streamline their billing and collection process.',
    cta: 'Start 7 Days Free Trial',
  },

  footer: {
    address: '#C168 TELA Office Building, Phnom Penh, Cambodia',
    email: 'info@webill365.com',
    phone: '+85593815074',
    copyright: `Copyright \u00A9 ${new Date().getFullYear()} WeBill365. All rights reserved.`,
    poweredBy: 'Powered by KOSIGN (Cambodia)',
    social: {
      facebook: 'https://facebook.com/webill365',
    },
    appLinks: {
      appStore: 'https://apps.apple.com/us/app/webill365/id6450245157',
      playStore: 'https://play.google.com/store/apps/details?id=com.kosign.webill&pcampaignid=web_share',
    },
  },
};
