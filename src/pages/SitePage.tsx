import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useParams, Link } from "react-router-dom";

export default function SitePage() {
  const { siteSlug } = useParams<{ siteSlug: string }>();
  const site = useQuery(api.sites.getSiteBySlug, { slug: siteSlug || "" });
  const categories = useQuery(api.sites.getCategoriesBySite, { siteSlug: siteSlug || "" });

  if (!site || !categories) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  const nicheColors = [
    "from-blue-500 to-blue-600",
    "from-purple-500 to-purple-600", 
    "from-green-500 to-green-600",
    "from-pink-500 to-pink-600",
    "from-indigo-500 to-indigo-600",
    "from-orange-500 to-orange-600",
    "from-teal-500 to-teal-600",
    "from-red-500 to-red-600",
    "from-cyan-500 to-cyan-600"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Quick Access
          </Link>
          
          {/* Site Header Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 mb-8">
            <div className="flex items-start space-x-6">
              <div className="text-6xl">{site.icon}</div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-4">
                  Discover opportunities on {site.name}
                </h1>
                <p className="text-xl text-gray-600 mb-6">{site.description}</p>
                
                {/* Stats */}
                <div className="flex space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{categories.length}</div>
                    <div className="text-sm text-gray-500">Categories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {categories.reduce((acc, cat) => acc + cat.niches.length, 0)}
                    </div>
                    <div className="text-sm text-gray-500">Niches</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">Live</div>
                    <div className="text-sm text-gray-500">Data</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for keywords, niches, or opportunities..."
                className="w-full px-6 py-4 pl-14 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none bg-white/80 backdrop-blur-sm shadow-lg"
                disabled
              />
              <svg className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs text-gray-500">Coming Soon</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <div key={category._id} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h2>
                  <p className="text-gray-600">{category.niches.length} opportunities available</p>
                </div>
                <div className="text-4xl opacity-20">
                  {categoryIndex === 0 ? "🎨" : "📈"}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.niches.map((niche, nicheIndex) => (
                  <Link
                    key={niche._id}
                    to={`/site/${siteSlug}/${category.slug}/${niche.slug}`}
                    className="group relative overflow-hidden"
                  >
                    <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:scale-105 group-hover:-translate-y-1">
                      {/* Gradient accent */}
                      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${nicheColors[nicheIndex % nicheColors.length]} rounded-t-2xl`}></div>
                      
                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${nicheColors[nicheIndex % nicheColors.length]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      
                      {/* Content */}
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3 text-lg">
                        {niche.name}
                      </h3>
                      
                      {/* Mock metrics */}
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Trend Score</span>
                          <span className="font-semibold text-green-600">
                            {85 + (nicheIndex * 3)}%
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Competition</span>
                          <span className="font-semibold text-orange-600">
                            {nicheIndex % 2 === 0 ? "Medium" : "Low"}
                          </span>
                        </div>
                      </div>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                          Trending
                        </span>
                        {nicheIndex % 3 === 0 && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                            High Revenue
                          </span>
                        )}
                      </div>
                      
                      {/* CTA */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-blue-600 text-sm font-medium">
                          View insights
                          <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                        
                        <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-blue-50 flex items-center justify-center transition-colors">
                          <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
