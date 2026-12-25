// Service pages. Every sentence here is visible on the site; keep it factual.
// Projects referenced by slug come from content/projects.ts.
export type Service = {
  slug: string
  name: string
  title: string
  description: string
  h1: string
  intro: string[]
  /** Card text on the home page (25 to 40 words). */
  card: string
  /** Line on the /services overview. */
  overview: string
  image: { slug: string; view: "desktop" | "mobile" }
  included: { heading: string; items: [string, string][] }
  process: { heading: string; steps: [string, string][] }
  projects: { heading: string; text: string; links: [string, string][] }
  faqs: [string, string][]
  cta: { heading: string; text: string }
}
export const areaServed = ["Mohali", "Chandigarh", "India"]
export const services: Service[] = [
  {
    slug: "shopify-developer-mohali",
    name: "Shopify development",
    title: "Shopify Developer in Mohali - Parkash Pathania",
    description:
      "Need a Shopify developer in Mohali? I set up stores, customise themes and build Liquid product sections that work well on mobile. See two live stores.",
    h1: "Shopify developer in Mohali",
    intro: [
      "I'm Parkash Pathania, a Shopify developer in Mohali. I set up new Shopify stores and customise existing ones, from the theme and menus to product pages and custom Liquid sections. I work with brands in Mohali and Chandigarh, and as a freelance Shopify developer for businesses elsewhere in India.",
      "Much of my Shopify experience comes from two live stores, Life Aveda Health and LifeSrota. On both I customised the storefront and product sections in Liquid, HTML, CSS and JavaScript, and made sure each layout held together on a phone as well as on a large screen.",
    ],
    card: "Shopify store setup, theme customisation and Liquid sections for product pages, built and checked for mobile. I have worked on two live Ayurveda stores, Life Aveda Health and LifeSrota.",
    overview:
      "New stores, changes to an existing theme, custom Liquid sections and product pages that read clearly on a phone.",
    image: { slug: "life-aveda", view: "mobile" },
    included: {
      heading: "What the work can include",
      items: [
        [
          "Shopify store setup",
          "Choosing and configuring a theme, adding collections and pages, and arranging the menus that customers use to find products.",
        ],
        [
          "Shopify theme customization",
          "Changing layouts, colours, type and spacing in the theme you already have, so the store looks like your brand without starting from scratch.",
        ],
        [
          "Custom Liquid sections",
          "Sections you can add, move and edit from the theme editor, such as product highlights, feature blocks and promotional banners.",
        ],
        [
          "Product pages",
          "Arranging images, descriptions, options and supporting details so a shopper understands the product before adding it to the cart.",
        ],
        [
          "Mobile layout",
          "Testing every section at phone widths and fixing anything that overflows, crowds together or is hard to tap.",
        ],
      ],
    },
    process: {
      heading: "How a Shopify project runs",
      steps: [
        [
          "We talk about the store",
          "You tell me what you sell, what is not working today and which pages matter most. If you already have a design in Figma, I start from that file.",
        ],
        [
          "I list the changes",
          "I write down the sections and pages I plan to build or change, so we agree on the scope before any code is written.",
        ],
        [
          "I build on a copy of the theme",
          "Work happens on a duplicate theme, so the live store keeps running while the changes are made and reviewed.",
        ],
        [
          "We review and publish",
          "You check the preview on your own phone and computer. When you are happy with it, the new theme is published.",
        ],
      ],
    },
    projects: {
      heading: "Shopify stores I have worked on",
      text: "Both stores sell Ayurveda products, and both needed product sections that stay easy to read on small screens.",
      links: [
        ["life-aveda", "See the Life Aveda Shopify store"],
        ["lifesrota", "See the LifeSrota Shopify store"],
      ],
    },
    faqs: [
      [
        "Can you work on my existing Shopify theme?",
        "Yes. Most of my Shopify work has been customising themes that were already in use. I can change layouts, add Liquid sections and rework product pages while keeping the parts of the theme that already work for you.",
      ],
      [
        "Do you only work with businesses in Mohali?",
        "No. I am based in Mohali, and I also work with businesses in Chandigarh and other parts of India. Most of the work can happen online, through calls and shared previews.",
      ],
      [
        "Can you build a Shopify store from my Figma design?",
        "Yes. I can turn a Figma design into a full theme or into new sections for the theme you have. The Figma to website page explains how the handover works.",
      ],
      [
        "How do you make sure the store works on phones?",
        "I check each section at phone, tablet and desktop widths while I build it, rather than leaving mobile to the end. Many shoppers browse on a phone first.",
      ],
    ],
    cta: {
      heading: "Tell me about your Shopify store",
      text: "Send me a short note about your store, what you sell and what you would like to change. I will reply with questions or a suggested next step.",
    },
  },
  {
    slug: "wordpress-developer-mohali",
    name: "WordPress development",
    title: "WordPress Developer in Mohali - Parkash Pathania",
    description:
      "WordPress developer in Mohali building business websites and WooCommerce stores with Elementor, custom forms and Stripe payments. View recent projects.",
    h1: "WordPress developer in Mohali",
    intro: [
      "I'm a WordPress developer in Mohali. I build business websites and WooCommerce stores, mostly with Elementor, and add the forms and payments a site needs to do its job. I started with WordPress during my internship in 2023, built Elementor sites for clients at Connect Infosoft, and still look after WordPress sites in my current role at JCBL Group.",
      "If you are looking for a freelance WordPress developer in India, two projects show the kind of work I do: Get Gambit, a medical support platform with Gravity Forms and Stripe payments, and Indian Big Bazaar, a WooCommerce store with customised product pages and an improved checkout.",
    ],
    card: "Business websites built with Elementor, WooCommerce stores, Gravity Forms and Stripe payments, plus updates and fixes for sites that are already live. Recent work includes Get Gambit and Indian Big Bazaar.",
    overview:
      "Elementor websites, WooCommerce stores, forms with online payments, and care for WordPress sites that are already running.",
    image: { slug: "indian-big-bazaar", view: "desktop" },
    included: {
      heading: "What I can do on WordPress",
      items: [
        [
          "Elementor websites",
          "Business sites and page layouts built in Elementor, arranged so that you can change text and images yourself after launch.",
        ],
        [
          "WooCommerce stores",
          "Product pages, category pages and checkout changes using WooCommerce, with Elementor and ShopLentor where they help.",
        ],
        [
          "Forms",
          "Enquiry, registration and application forms built with Gravity Forms, laid out so they are quick to fill in on a phone.",
        ],
        [
          "Stripe payments",
          "Card payments taken through your forms or your store with Stripe, as on the Get Gambit platform.",
        ],
        [
          "Maintenance",
          "Theme and plugin updates, fixes when an update breaks a layout, and small content or design changes as your business changes.",
        ],
      ],
    },
    process: {
      heading: "How a WordPress project runs",
      steps: [
        [
          "First conversation",
          "We go through what the site is for, who uses it and whether you are starting fresh or improving a site you already have.",
        ],
        [
          "Page plan",
          "I map out the pages, forms and plugins the site needs, so there are no surprises about what will be built.",
        ],
        [
          "Build and connect",
          "I build the pages in Elementor, set up WooCommerce or Gravity Forms where needed and connect Stripe for payments.",
        ],
        [
          "Test and hand over",
          "I test the forms, payments and layouts on phone and desktop, then show you how to edit the content yourself.",
        ],
      ],
    },
    projects: {
      heading: "WordPress projects",
      text: "One is a service platform built around forms and payments; the other is an online shop built on WooCommerce.",
      links: [
        ["get-gambit", "See the Get Gambit WordPress project"],
        ["indian-big-bazaar", "See the Indian Big Bazaar WooCommerce store"],
      ],
    },
    faqs: [
      [
        "Can you fix or redesign my current WordPress site?",
        "Yes. I can work inside your existing site, whether that means fixing a broken layout, rebuilding a few pages in Elementor or refreshing the whole design.",
      ],
      [
        "Do you build WooCommerce stores?",
        "Yes. On Indian Big Bazaar I customised WooCommerce product pages with Elementor and ShopLentor and worked on the checkout flow.",
      ],
      [
        "Can customers pay through a form on my site?",
        "Yes. Gravity Forms can pass payments to Stripe, which is how payments work on Get Gambit. Customers fill in the form and pay in the same step.",
      ],
      [
        "Will I be able to edit the website myself?",
        "That is the aim. I build pages in Elementor so that text, images and simple sections can be changed without touching code, and I show you how.",
      ],
    ],
    cta: {
      heading: "Tell me about your WordPress site",
      text: "Whether you need a new site, a WooCommerce store or help with one that already exists, send me a few lines about it and I will get back to you.",
    },
  },
  {
    slug: "landing-page-design",
    name: "Landing page design",
    title: "Landing Page Designer in India - Parkash Pathania",
    description:
      "Landing page designer in India creating fast, mobile-first pages for Google Ads and Meta Ads campaigns, from the Figma layout to the finished build.",
    h1: "Landing page designer for Google and Meta Ads",
    intro: [
      "I'm a landing page designer in India, and I build pages for Google Ads and Meta Ads campaigns as part of my current role at JCBL Group. I design the layout in Figma, build the page, and check that it loads quickly and reads well on a phone, because that is where most ad clicks arrive.",
      "A good landing page does one job. It picks up where the ad left off, explains the offer clearly and makes the next step obvious, whether that is a form, a call or a purchase.",
    ],
    card: "Pages for Google Ads and Meta Ads campaigns with one clear goal, a message that matches the ad and a layout that loads quickly on a phone. Designed in Figma, then built.",
    overview:
      "Single-goal pages for Google Ads and Meta Ads campaigns, designed in Figma and built to load quickly on mobile.",
    image: { slug: "get-gambit", view: "mobile" },
    included: {
      heading: "What goes into each page",
      items: [
        [
          "One goal per page",
          "Every section points to a single action, so visitors are not pulled towards other pages or offers.",
        ],
        [
          "A message that matches the ad",
          "The headline and first screen repeat the promise made in the ad, so people know they have arrived in the right place. This matters for Google Ads landing page design and Meta Ads landing page design alike.",
        ],
        [
          "Mobile speed",
          "Light pages with compressed images and only the scripts they need, tested on phone screens first.",
        ],
        [
          "Forms that are easy to finish",
          "Short forms with clear labels and large tap targets, connected to wherever you collect enquiries.",
        ],
      ],
    },
    process: {
      heading: "From brief to live page",
      steps: [
        [
          "Share the campaign",
          "You send me the ad copy, the offer and the action you want people to take.",
        ],
        [
          "Layout in Figma",
          "I design the page in Figma so you can see and comment on the structure before it is built.",
        ],
        [
          "Build",
          "I build the page on the platform that suits your setup, such as WordPress with Elementor, Shopify or a hand-coded page.",
        ],
        [
          "Check before the ads run",
          "I test the form, the links and the page speed on phone and desktop before your campaign sends traffic to it.",
        ],
      ],
    },
    projects: {
      heading: "More about my work",
      text: "Landing pages are part of my day-to-day work at JCBL Group. You can read more about my background, or get in touch about your campaign.",
      links: [
        ["/about", "Read about my background and experience"],
        ["/#contact", "Get in touch about your campaign"],
      ],
    },
    faqs: [
      [
        "How is a landing page different from my home page?",
        "A home page introduces your whole business. A landing page is written for one campaign and one action, which makes it easier for visitors who arrive from an ad to decide quickly.",
      ],
      [
        "Can you design pages for campaigns that are already running?",
        "Yes. If your ads are live and the page they lead to is not converting the way you hoped, I can design a new page that follows the ad more closely.",
      ],
      [
        "Which platform will the landing page be built on?",
        "It depends on your current site. I can build landing pages in WordPress with Elementor, in Shopify, or as standalone HTML, CSS and JavaScript pages.",
      ],
      [
        "Can the page include a form?",
        "Yes. Most of the pages I build end in a short form, and I keep it to the fields you genuinely need so that more people complete it.",
      ],
    ],
    cta: {
      heading: "Planning an ad campaign?",
      text: "Tell me what you are advertising and where the ads will run, and I will suggest how the landing page could be structured.",
    },
  },
  {
    slug: "figma-to-website",
    name: "Figma to website",
    title: "Figma to Shopify & WordPress Developer - Parkash",
    description:
      "Have a Figma design ready? I turn it into a responsive Shopify, WordPress, Elementor or Next.js website, with careful attention to layout and mobile.",
    h1: "Figma to Shopify and WordPress development",
    intro: [
      "If you have a finished design and need a Figma to Shopify developer, or someone to build it in WordPress, Elementor or Next.js, I can take it from there. I design in Figma myself, so I read files the way designers set them up and notice early when a layout will need extra thought on smaller screens.",
      "The aim is a website that looks like the design at every width, built from sections that you or your team can reuse when you add new pages later.",
    ],
    card: "Your Figma design turned into a responsive Shopify, WordPress, Elementor or Next.js website, built from reusable sections and checked carefully against the design before launch.",
    overview:
      "Your finished Figma design built as a responsive Shopify, WordPress, Elementor or Next.js website.",
    image: { slug: "careerondesk", view: "desktop" },
    included: {
      heading: "What the build covers",
      items: [
        [
          "File handover",
          "I go through the Figma file with you, confirm the pages and states that need building, and ask about anything the design does not show, such as error messages or empty states.",
        ],
        [
          "Responsive build",
          "Every page is built to work from phone to wide desktop screens. Where the design has only a desktop frame, I suggest how it should adapt.",
        ],
        [
          "Reusable sections",
          "Repeated parts of the design become sections or components, whether that is a Shopify section, an Elementor template or a Next.js component.",
        ],
        [
          "Checks before launch",
          "I compare the build with the design, test links and forms, and check the pages in different browsers before anything goes live.",
        ],
      ],
    },
    process: {
      heading: "How the handover works",
      steps: [
        [
          "Send the file",
          "Share the Figma file with view access and tell me which platform the site should run on: Figma to WordPress, Figma to Elementor, Shopify or Next.js.",
        ],
        [
          "Questions first",
          "I note anything unclear in the design and we settle those points before the build starts.",
        ],
        [
          "Section by section",
          "I build the shared parts first, such as the header, footer and common blocks, then assemble each page from them.",
        ],
        [
          "Side-by-side review",
          "You review the build against the design on your own devices, and I adjust anything that does not match.",
        ],
      ],
    },
    projects: {
      heading: "Related work",
      text: "CareerOnDesk started as Figma designs for three dashboards, which I then built in HTML, CSS, Bootstrap and JavaScript. For platform-specific work, see my Shopify and WordPress pages.",
      links: [
        ["careerondesk", "See the CareerOnDesk job portal build"],
        ["/services/shopify-developer-mohali", "Shopify development in Mohali"],
        ["/services/wordpress-developer-mohali", "WordPress development in Mohali"],
      ],
    },
    faqs: [
      [
        "Do you also design in Figma, or only build?",
        "Both. I design wireframes and interfaces in Figma, and I also build from designs made by other designers.",
      ],
      [
        "What if my design only has a desktop version?",
        "I can still build it. I will suggest how each section should behave on tablets and phones, and we agree on that before I build.",
      ],
      [
        "Which platform should I choose for my design?",
        "Shopify suits an online store that you want to manage easily. WordPress suits content-led sites and WooCommerce shops. Next.js suits projects that need custom code. I can talk through the trade-offs with you.",
      ],
      [
        "Can my team keep editing the site after the build?",
        "Yes. I build with reusable sections so that new pages can be put together from parts that already match the design.",
      ],
    ],
    cta: {
      heading: "Have a Figma file ready?",
      text: "Send me a link to the design and tell me which platform you have in mind. I will look through it and reply with any questions.",
    },
  },
]
