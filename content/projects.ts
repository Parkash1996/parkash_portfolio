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
