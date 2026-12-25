export const filters = ["All", "Shopify", "WordPress", "Frontend"] as const
export type Filter = (typeof filters)[number]
export type Study = {
  slug: string
  name: string
  url?: string
  category: Exclude<Filter, "All">
  technologies: string[]
  summary: string
  work: string[]
  /** One line for the home page list. */
  line: string
  study: {
    title: string
    description: string
    h1: string
    intro: string
    project: string[]
    worked: string
    tech: string
    service: string
    related: string
  }
}
export const featured: Study[] = [
  {
    slug: "life-aveda",
    name: "Life Aveda Health",
    url: "https://lifeavedahealth.com",
    category: "Shopify",
    technologies: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    summary:
      "A responsive Ayurveda store with a customised storefront, product pages and navigation.",
    work: [
      "Customised the Shopify storefront and navigation for browsing the Ayurveda range.",
      "Adapted product page layouts for desktop and mobile using Liquid, HTML, CSS and JavaScript.",
    ],
    line: "Ayurveda store on Shopify with a customised storefront and product pages",
    study: {
      title: "Life Aveda: Ayurveda Shopify Store - Case Study",
      description:
        "How I designed and developed Life Aveda's Ayurveda Shopify store, with a customised storefront, product pages and navigation for desktop and mobile.",
      h1: "Life Aveda: an Ayurveda Shopify store",
      intro:
        "Life Aveda Health sells Ayurveda products online through a Shopify store. As the Ayurveda Shopify developer on the project, I customised the storefront, the product pages and the navigation so the range is easy to browse on a phone or a desktop.",
      project: [
        "The store needed to present a wide range of Ayurveda products in a way that felt calm and easy to follow. Shoppers move between collections and product pages, so the menus and page layouts carry much of the experience.",
        "Like many herbal products websites, it has to work well on small screens, where a lot of browsing happens. That shaped most of the decisions about layout and spacing.",
      ],
      worked:
        "I worked in the store's Shopify theme, changing how the storefront and navigation present the range and adapting the product page layouts. Each change was checked at desktop and mobile widths so that images, text and buttons kept a clear order on every screen.",
      tech: "The work was done in Shopify's Liquid templates, with HTML and CSS for structure and layout and JavaScript for interactive parts of the pages.",
      service: "shopify-developer-mohali",
      related: "lifesrota",
    },
  },
  {
    slug: "lifesrota",
    name: "LifeSrota",
    url: "https://lifesrota.com",
    category: "Shopify",
    technologies: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    summary:
      "A responsive store with customised product sections, tuned for desktop and mobile.",
    work: [
      "Customised Shopify product sections in Liquid, HTML, CSS and JavaScript.",
      "Adjusted how the sections lay out across phone and desktop screens.",
    ],
    line: "Shopify store with customised product sections for desktop and mobile",
    study: {
      title: "LifeSrota: Ayurvedic Ecommerce Website Design",
      description:
        "A look at LifeSrota, an Ayurvedic ecommerce website on Shopify with a clean storefront, customised product sections and a responsive mobile layout.",
      h1: "LifeSrota: an Ayurvedic ecommerce website",
      intro:
        "LifeSrota is an Ayurvedic ecommerce website built on Shopify. My part in its design and development was customising the storefront and the product sections, and making sure they laid out properly on both desktop and mobile screens.",
      project: [
        "LifeSrota presents its Ayurvedic range through a clean Shopify storefront. The product sections are where shoppers spend most of their time, so they had to be easy to scan and consistent from one product to the next.",
        "As with other herbal products websites, many visitors arrive on a phone, so the mobile layout needed as much care as the desktop one.",
      ],
      worked:
        "I customised the store's product sections in Liquid, HTML, CSS and JavaScript, then adjusted how those sections behave across screen sizes. Content that sits side by side on a desktop stacks in a sensible order on a phone, without awkward gaps or cramped text.",
      tech: "Liquid templates drive the Shopify theme, while HTML, CSS and JavaScript shape the sections and their behaviour on different devices.",
      service: "shopify-developer-mohali",
      related: "life-aveda",
    },
  },
  {
    slug: "get-gambit",
    name: "Get Gambit",
    url: "https://getgambit.ca",
    category: "WordPress",
    technologies: ["WordPress", "Elementor", "Gravity Forms", "Stripe"],
    summary: "A medical support platform with secure Stripe payments and clear forms.",
    work: [
      "Built page layouts in WordPress with Elementor and created forms with Gravity Forms.",
      "Integrated Stripe for payments on the medical support platform.",
    ],
    line: "WordPress medical support platform with Gravity Forms and Stripe payments",
    study: {
      title: "Get Gambit: WordPress Stripe Integration Case Study",
      description:
        "How I built Get Gambit, a WordPress medical support website with Elementor pages, Gravity Forms and secure Stripe payment integration.",
      h1: "Get Gambit: a WordPress site with Stripe payments",
      intro:
        "Get Gambit is a medical support platform built on WordPress. The project combined page layouts in Elementor, forms built with Gravity Forms and a WordPress Stripe integration so that payments could be taken securely on the site.",
      project: [
        "The platform depends on forms. Visitors need to give the right information and, where needed, pay in the same step, so the forms and payment flow had to be clear and dependable.",
        "For anyone looking for a healthcare website developer, this project shows how forms and payments can sit inside an ordinary WordPress site without a separate system.",
      ],
      worked:
        "I built the page layouts in WordPress with Elementor and created the site's forms with Gravity Forms. I then integrated Stripe so that a Gravity Forms Stripe payment can be completed as part of the form, keeping card handling with Stripe rather than on the site itself.",
      tech: "WordPress runs the site, Elementor handles page layouts, Gravity Forms manages the forms and Stripe processes payments.",
      service: "wordpress-developer-mohali",
      related: "indian-big-bazaar",
    },
  },
  {
    slug: "careerondesk",
    name: "CareerOnDesk",
    category: "Frontend",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "Figma"],
    summary:
      "A job portal with separate dashboards for candidates, recruiters and administrators.",
    work: [
      "Designed the dashboard interfaces in Figma for the three roles.",
      "Built the candidate, recruiter and admin dashboards with HTML, CSS, Bootstrap and JavaScript.",
    ],
    line: "Job portal with candidate, recruiter and admin dashboards, designed in Figma",
    study: {
      title: "CareerOnDesk: Job Portal Website Design Case Study",
      description:
        "Explore CareerOnDesk, a responsive job portal website design with separate candidate, recruiter and admin dashboards, planned in Figma.",
      h1: "CareerOnDesk: a job portal website design",
      intro:
        "CareerOnDesk is a job portal website design with three separate dashboards: one for candidates, one for recruiters and one for administrators. I planned the interfaces in Figma and then built them as a responsive front end.",
      project: [
        "A job portal serves people with very different goals. Candidates look for roles and track applications, recruiters manage their listings, and administrators oversee the whole platform.",
        "Giving each role its own dashboard kept every screen focused on that person's tasks instead of showing everyone everything.",
      ],
      worked:
        "I designed the dashboard interfaces in Figma for all three roles, which made the job portal UI design easy to review before any code was written. I then built the candidate, recruiter and admin dashboards with HTML, CSS, Bootstrap and JavaScript. The recruiter dashboard design in particular had to keep listings and applicants easy to find.",
      tech: "Figma was used for the interface design. HTML, CSS and Bootstrap provide the responsive layout, and JavaScript adds the interactive parts of the dashboards.",
      service: "figma-to-website",
      related: "get-gambit",
    },
  },
  {
    slug: "indian-big-bazaar",
    url: "https://indianbigbazzar.com/",
    name: "Indian Big Bazaar",
    category: "WordPress",
    technologies: ["WordPress", "WooCommerce", "Elementor", "ShopLentor"],
    summary: "An online store with customised product pages and an improved checkout.",
    work: [
      "Customised WooCommerce product pages using Elementor and ShopLentor.",
      "Worked on the store’s checkout flow in WordPress.",
    ],
    line: "WooCommerce online store with customised product pages and checkout",
    study: {
      title: "Indian Big Bazaar: WooCommerce Store Case Study",
      description:
        "See how I developed the Indian Big Bazaar WooCommerce store, with customised product pages and an improved checkout using Elementor and ShopLentor.",
      h1: "Indian Big Bazaar: a WooCommerce store",
      intro:
        "Indian Big Bazaar is an online store built on WordPress and WooCommerce. As the WooCommerce store developer, I customised the product pages with Elementor and ShopLentor and worked on improving the checkout.",
      project: [
        "An online shop lives or dies on two kinds of page: the product page, where people decide, and the checkout, where they pay. Both needed attention on this store.",
        "The store runs on WooCommerce, so the work had to fit within WordPress while still giving the pages a layout of their own.",
      ],
      worked:
        "For the WooCommerce product page design, I used Elementor and ShopLentor to customise how products are presented. I also worked on the store's checkout flow in WordPress, part of the WooCommerce checkout customization that aimed to make paying more straightforward.",
      tech: "WordPress and WooCommerce run the store, Elementor builds the page layouts, and ShopLentor adds WooCommerce-specific building blocks to Elementor.",
      service: "wordpress-developer-mohali",
      related: "careerondesk",
    },
  },
]
type Unconfirmed = { needsConfirmation: true }
export type OtherProject = {
  slug: string
  name: string
  url: string
  summary: string
  company: string
  role: Unconfirmed | string
  technologies: Unconfirmed | string[]
}
const unconfirmed = { needsConfirmation: true } as const
const group = { company: "JCBL Group", role: unconfirmed, technologies: unconfirmed }
export const more: OtherProject[] = [
  {
    ...group,
    slug: "jcbl-auto-moto",
    name: "JCBL Auto Moto",
    url: "https://jcblautomoto.com",
    summary: "Automotive spare parts exporter",
  },
  {
    ...group,
    slug: "jcbl-batteries",
    name: "JCBL Batteries",
    url: "https://jcblbatteries.com",
    summary: "Battery supplier and exporter",
  },
  {
    ...group,
    slug: "jcbl-tyres",
    name: "JCBL Tyres",
    url: "https://jcbltyres.com",
    summary: "Tyre supplier and exporter",
  },
  {
    slug: "codeapp-technologies",
    name: "CodeApp Technologies",
    url: "https://codeapptechnologies.com",
    summary: "Software and web development company",
    company: "CodeApp Technologies",
    role: unconfirmed,
    technologies: unconfirmed,
  },
]
export const projects = [...featured, ...more]
export const technologies = Array.from(
  new Set(featured.flatMap((project) => project.technologies)),
)
export function readFilter(value?: string | null): Filter {
  return filters.find((f) => f.toLowerCase() === value?.toLowerCase()) ?? "All"
}
