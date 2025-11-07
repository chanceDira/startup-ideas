import { query } from "./_generated/server";
import { v } from "convex/values";

// Helper function to get mock sites data
const getMockSites = () => [
  {
    _id: "site1" as any,
    name: "Fiverr",
    description: "Discover freelance opportunities and trending services",
    icon: "💼",
    slug: "fiverr"
  },
  {
    _id: "site2" as any,
    name: "Acquire.com",
    description: "Explore startup acquisitions and business opportunities",
    icon: "🏢",
    slug: "acquire"
  },
  {
    _id: "site3" as any,
    name: "Reddit",
    description: "Find trending discussions and community insights",
    icon: "🔥",
    slug: "reddit"
  },
  {
    _id: "site4" as any,
    name: "IndieHackers",
    description: "Discover indie maker projects and revenue insights",
    icon: "🚀",
    slug: "indiehackers"
  },
  {
    _id: "site5" as any,
    name: "AI Apps Database",
    description: "Explore AI tools and emerging tech opportunities",
    icon: "🤖",
    slug: "ai-apps"
  },
  {
    _id: "site6" as any,
    name: "Accelerator",
    description: "Track startup accelerator programs and investments",
    icon: "⚡",
    slug: "accelerator"
  }
];

export const getAllSites = query({
  args: {},
  handler: async (ctx) => {
    return getMockSites();
  },
});

export const getSiteBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const sites = getMockSites();
    return sites.find((site: any) => site.slug === args.slug) || null;
  },
});

export const getCategoriesBySite = query({
  args: { siteSlug: v.string() },
  handler: async (ctx, args) => {
    // Return mocked categories based on site
    if (args.siteSlug === "fiverr") {
      return [
        {
          _id: "cat1" as any,
          name: "Graphics & Design",
          slug: "graphics-design",
          niches: [
            { _id: "niche1" as any, name: "Logo Design", slug: "logo-design" },
            { _id: "niche2" as any, name: "Brand Style Guides", slug: "brand-style-guides" },
            { _id: "niche3" as any, name: "Game Art", slug: "game-art" },
            { _id: "niche4" as any, name: "UX Design", slug: "ux-design" },
            { _id: "niche5" as any, name: "App Design", slug: "app-design" },
            { _id: "niche6" as any, name: "Landing Page Design", slug: "landing-page-design" }
          ]
        },
        {
          _id: "cat2" as any,
          name: "Digital Marketing",
          slug: "digital-marketing",
          niches: [
            { _id: "niche7" as any, name: "Social Media Marketing", slug: "social-media-marketing" },
            { _id: "niche8" as any, name: "SEO Services", slug: "seo-services" },
            { _id: "niche9" as any, name: "Content Marketing", slug: "content-marketing" }
          ]
        }
      ];
    }
    
    // Default categories for other sites
    return [
      {
        _id: "cat_default" as any,
        name: "General Opportunities",
        slug: "general",
        niches: [
          { _id: "niche_default" as any, name: "Trending Ideas", slug: "trending-ideas" }
        ]
      }
    ];
  },
});
