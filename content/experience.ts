type Job = { employer: string; title: string; dates: string; details: string[] }
export const jobs: Job[] = [
  {
    employer: "JCBL Group Pvt. Ltd.",
    title: "Web Designer",
    dates: "September 2025 to present",
    details: [
      "Manage corporate and eCommerce sites on WordPress, Shopify and Next.js, including Life Aveda, Life Srota, Orthrem, JCBL Handtool, Auto Moto Tyres and Aveda Ayur (B2B).",
      "Design wireframes and UI mockups in Figma.",
      "Build landing pages for Google Ads and Meta Ads campaigns.",
      "Work with marketing and SEO teams to improve speed, responsiveness and accessibility.",
    ],
  },
  {
    employer: "Connect Infosoft Pvt. Ltd.",
    title: "Web Designer",
    dates: "December 2023 to June 2025",
    details: [
      "Designed responsive sites and UI mockups to client brand guidelines.",
      "Built and customised WordPress sites with Elementor.",
      "Created social media and digital marketing assets.",
    ],
  },
  {
    employer: "Netsterz Infotech Pvt. Ltd.",
    title: "Web Designer Intern",
    dates: "March 2023 to September 2023",
    details: [
      "Built and customised WordPress sites with Elementor.",
      "Customised themes and supported performance work.",
    ],
  },
]
export const education = [
  {
    course: "MERN Stack Course",
    school: "Solitaire Infosys, Mohali",
    dates: "October 2022 to March 2023",
  },
  {
    course: "Bachelor of Science",
    school: "Punjab Technical University",
    dates: "2014 to 2017",
  },
]
export const skills: Record<string, string[]> = {
  Frontend: [
    "HTML5",
    "CSS3",
    "Bootstrap",
    "JavaScript (ES6)",
    "Next.js",
    "Responsive design",
    "Cross-browser compatibility",
  ],
  "CMS and commerce": [
    "WordPress",
    "Shopify",
    "Elementor",
    "WooCommerce",
    "ShopLentor",
    "Gravity Forms",
  ],
  Design: ["Figma", "Adobe Photoshop", "UI/UX", "Landing pages"],
  "Integration and growth": [
    "Stripe",
    "Performance optimisation",
    "SEO-friendly development",
    "Google Ads and Meta Ads landing pages",
  ],
  Tools: ["Git (basic)"],
}
