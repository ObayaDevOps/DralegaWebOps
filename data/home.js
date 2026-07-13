export const HOME = {
  hero: {
    heading: 'Websites for',
    headingLine2: 'Uganda’s most',
    headingEmphasis: 'ambitious',
    headingTail: 'businesses.',
    headingWords: [ 'brands.','restaurants.', 'hotels.', 'artists.'],
    tagline: 'Designed to compete globally.\nBuilt for how Uganda actually works.',
    credential1: 'Bank-grade engineering. Founding member of Afropocene.',
    credential2: 'Built by a former AVP Software Developer ($7T in assets) and a working artist.',
    ctaPrimary: {label: 'SEE THE WORK', href: '#work'},
    ctaSecondary: {label: 'START A PROJECT', href: '#start'},
    marqueeItems: [
      'PAYMENTS', 'WHATSAPP', 'DESIGN', 'NEXT.JS', 'SANITY',
      'PESAPAL', 'SHOPIFY', 'MTN MOMO', 'AIRTEL MONEY', 'CRYPTO',
      'HEADLESS CMS', 'TYPESCRIPT', 'POSTGRES', 'BRAND SYSTEMS', 'MOTION',
    ],
  },
  workSection: {
    eyebrow: '/SECTION 01 — WORK',
    heading: 'Eight projects.',
    headingEmphasis: 'One studio.',
    headingTail: 'Built to last.',
    indexLink: {label: 'VIEW ALL PROJECTS', href: '/work'},
  },
  studioSection: {
    eyebrow: '/SECTION 02 — STUDIO',
    body:
      'We are two people who care a lot. A bank engineer who left a $7T balance sheet, ' +
      'and a working artist with a studio practice. The combination is the point.',
    bodyEmphasis: 'The combination is the point.',
    stats: [
      {label: 'SINCE', value: '2021'},
      {label: 'SHIPPED', value: '40+ projects'},
      {label: 'HEADCOUNT', value: '2 + collaborators'},
    ],
    capabilities: [
      {label: 'BUILD', items: ['Next.js', 'TypeScript', 'Sanity', 'Shopify', 'Postgres', 'Headless CMS']},
      {label: 'PAY', items: ['Pesapal', 'MTN MoMo', 'Airtel Money', 'Stripe', 'Crypto rails']},
      {label: 'DESIGN', items: ['Brand systems', 'Editorial type', 'Motion', 'Art direction', 'UX research']},
      {label: 'GROW', items: ['SEO (PR 95+)', 'Analytics', 'Email', 'WhatsApp', 'Performance']},
    ],
  },
  featuresSection: {
    eyebrow: '/BUILT-IN INTEGRATIONS',
    layers: [
      {
        label: 'PESAPAL PAYMENTS',
        heading: 'Online Payments with Pesapal',
        subheading: 'We have a working relationship with Pesapal and can help you:',
        bullets: [
          'Integrate card payments into your existing accounting set-up',
          'Accept online payments from anywhere in the world',
        ],
        imageCaption: 'PESAPAL · PAYMENTS',
        image: {url: '/images/DWO/pesapalStockImg.avif'},
        imageAlt: 'Pesapal POS card payment terminal with M-Pesa till and mobile payment app',
        reversed: false,
      },
      {
        label: 'META API',
        heading: 'WhatsApp Integration',
        subheading: 'Run your online business from your phone',
        bullets: ['Get and respond to orders on the go with integrated alerts'],
        imageCaption: 'WHATSAPP · MOBILE',
        cmsIndex: 0,
        imageBg: true,
        mobileSize: 596,
        mobileBleed: true,
        reversed: true,
      },
      {
        label: 'SANITY CMS',
        heading: 'Edit Content anywhere, anytime',
        subheading: 'Sanity CMS: Content Operating System for the AI-era',
        bullets: [
          'Keep content fresh, relevant and correct',
          'Keep events pages up to date',
          "Same backend is used by 'Nike', 'Samsung' & 'Eurostar'",
        ],
        imageCaption: 'SANITY · MOBILE BACKEND',
        cta: {label: 'LEARN MORE', href: 'https://www.sanity.io/studio'},
        cmsIndex: 1,
        desktopSize: 357,
        mobileSize: 259,
        reversed: false,
      },
    ],
  },
  faqSection: {
    eyebrow: '/SECTION 03 — FAQ',
    heading: 'Questions we\nget asked.',
    items: [
      {
        q: 'How long does a project take?',
        a: "Most sites ship in 4–8 weeks from kickoff. E-commerce builds and custom web apps typically run 8–12 weeks depending on integration complexity. We'll give you a hard timeline before anything is signed.",
      },
      {
        q: 'Do you also do design?',
        a: 'Yes we do. We can create whole brand identities and design systems that work across your website, social media posts, even your packaging for physical products and concepts for retail locations.',
      },
      {
        q: 'What do I need to provide to get started?',
        a: 'A rough idea of what you want and a willingness to give feedback. We can work from a napkin sketch, an existing site you admire, or a detailed brief. The more you share upfront, the tighter the first draft.',
      },
      {
        q: 'Do you handle Online and Mobile Money payments?',
        a: "Yes: MTN MoMo, Airtel Money, and Pesapal (online & international card payments) are all in our stack. We've built payment flows that work for both Ugandan and International customers out of the box, including mobile-first checkout.",
      },
      {
        q: 'I already have a website. Can you redesign it?',
        a: "Absolutely. Redesigns are some of our most common engagements. We audit what's working, preserve your SEO equity where possible, and rebuild on a stack that's actually maintainable going forward.",
      },
      {
        q: 'Why would I choose you when I can just vibe-code it myself?',
        a: "Nothing is stopping you from vibe-coding your website, but your clients can tell, and it makes them question: if you're cutting corners with your website, what else is your business cutting corners with? We have over 10 years of expertise in design and coding in professional environments.",
      },
      {
        q: "I've vibe-coded a starting point for my website, can you professionalise it?",
        a: "Yes, and it's a great way to start. We take vibe-coded prototypes and make them production-ready: hardening the code, adding payments, wiring up analytics, and tightening the design so it looks and feels professional. You keep the momentum of what you've built; we handle security, performance, and everything else needed to ship it with confidence.",
      },
      {
        q: 'What does the monthly retainer cover?',
        a: "Updates, content changes, performance monitoring, and priority support. Retainer clients also get first access to new slots and a dedicated Slack channel. It's like having a dedicated developer on your team at a much lower cost, designed for businesses that treat their website as infrastructure, not a one-time project.",
      },
      {
        q: 'Do you work with clients outside Uganda?',
        a: "We do. We've worked with clients across East Africa and remotely with teams in Europe and North America. Time zones haven't been a problem; we overlap well with most.",
      },
    ],
  },
  startSection: {
    eyebrow: '/SECTION 04 — START',
    heading: 'Tell us what you’re',
    headingEmphasis: 'building.',
    scopeOptions: ['E-commerce', 'Brand site', 'Web app', 'Booking', 'CMS rebuild', 'Brand system', 'Other'],
    budgetOptions: ['Foundation — from $1,000', 'Commerce — from $2,000', 'Bespoke — from $3,500', 'Retainer — $250/mo', "Not sure yet"],
    submitLabel: 'SEND BRIEF',
    successMessage: 'Brief received. We’ll be in touch within 24 hours.',
  },
};
