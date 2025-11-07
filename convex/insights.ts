import { query } from "./_generated/server";
import { v } from "convex/values";

export const getInsightsByNiche = query({
  args: { 
    siteSlug: v.string(),
    categorySlug: v.string(),
    nicheSlug: v.string()
  },
  handler: async (ctx, args) => {
    // Return mocked insights data based on niche
    const insightsData = {
      "brand-style-guides": {
        title: "Brand Style Guides Insights 💡",
        popular: {
          description: "Complete brand identity packages with logo, colors, and typography guidelines",
          revenue: "$125K",
          orders: "2,340"
        },
        rising: {
          description: "Minimalist brand guides for tech startups and SaaS companies",
          revenue: "$89K",
          orders: "1,890"
        },
        exploding: {
          description: "AI-generated brand style guides with automated color palettes",
          revenue: "$67K",
          orders: "1,456"
        },
        keywords: ["brand identity", "style guide", "logo design", "color palette", "typography"],
        problems: "Many small businesses struggle with maintaining consistent branding across different platforms and materials. They often lack the design expertise to create comprehensive brand guidelines, leading to inconsistent visual identity that confuses customers and weakens brand recognition.",
        opportunities: "There's a growing demand for affordable, template-based brand style guides that can be customized quickly. AI-powered tools for generating color palettes and typography combinations are becoming increasingly popular. Consider creating niche-specific brand guide templates for industries like healthcare, finance, or e-commerce."
      },
      "logo-design": {
        title: "Logo Design Insights 💡",
        popular: {
          description: "Custom logo design with multiple concepts and revisions",
          revenue: "$156K",
          orders: "3,120"
        },
        rising: {
          description: "Animated logos and motion graphics for digital brands",
          revenue: "$98K",
          orders: "2,100"
        },
        exploding: {
          description: "AI-assisted logo creation with human refinement",
          revenue: "$78K",
          orders: "1,890"
        },
        keywords: ["logo design", "brand identity", "vector graphics", "business logo", "startup branding"],
        problems: "Businesses need memorable logos but often receive generic designs that don't reflect their unique value proposition. Many designers struggle to balance creativity with commercial viability, and clients frequently request unlimited revisions without clear direction.",
        opportunities: "Specialized logo design for emerging industries like crypto, sustainability, and remote work tools. Consider offering logo animation services or creating industry-specific logo packages with pre-designed elements that can be customized quickly."
      }
    };

    return insightsData[args.nicheSlug as keyof typeof insightsData] || {
      title: "General Insights 💡",
      popular: {
        description: "Popular services in this category",
        revenue: "$50K",
        orders: "1,000"
      },
      rising: {
        description: "Rising trends in this space",
        revenue: "$30K",
        orders: "600"
      },
      exploding: {
        description: "Rapidly growing opportunities",
        revenue: "$20K",
        orders: "400"
      },
      keywords: ["trending", "opportunity", "growth", "market"],
      problems: "Various challenges exist in this market space that present opportunities for innovative solutions.",
      opportunities: "Multiple opportunities are available for entrepreneurs willing to solve existing problems with creative approaches."
    };
  },
});
