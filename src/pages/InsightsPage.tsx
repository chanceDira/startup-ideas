import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";

export default function InsightsPage() {
  const { siteSlug, categorySlug, nicheSlug } = useParams<{ 
    siteSlug: string; 
    categorySlug: string; 
    nicheSlug: string; 
  }>();
  
  const insights = useQuery(api.insights.getInsightsByNiche, {
    siteSlug: siteSlug || "",
    categorySlug: categorySlug || "",
    nicheSlug: nicheSlug || ""
  });

  const [copiedKeyword, setCopiedKeyword] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyword(text);
    setTimeout(() => setCopiedKeyword(null), 2000);
  };

  if (!insights) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-12">
          <Link 
            to={`/site/${siteSlug}`} 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to {siteSlug}
          </Link>
          
          {/* Title Card */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">{insights.title}</h1>
                <p className="text-blue-100 text-lg">Real-time market intelligence and opportunity analysis</p>
              </div>
              <div className="text-6xl opacity-20">💡</div>
            </div>
            
            {/* Live indicator */}
            <div className="flex items-center mt-6">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-blue-100 text-sm">Live data • Updated 2 minutes ago</span>
            </div>
          </div>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Popular Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full -mr-10 -mt-10 opacity-10"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Popular</h3>
                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">{insights.popular.revenue}</div>
              <div className="text-sm text-gray-500 mb-4">Monthly Revenue</div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">{insights.popular.description}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Orders</span>
                <span className="font-semibold text-gray-900">{insights.popular.orders}</span>
              </div>
            </div>
          </div>

          {/* Rising Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full -mr-10 -mt-10 opacity-10"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Rising</h3>
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">{insights.rising.revenue}</div>
              <div className="text-sm text-gray-500 mb-4">Monthly Revenue</div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">{insights.rising.description}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Orders</span>
                <span className="font-semibold text-gray-900">{insights.rising.orders}</span>
              </div>
            </div>
          </div>

          {/* Exploding Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-400 to-pink-500 rounded-full -mr-10 -mt-10 opacity-10"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Exploding</h3>
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-red-500 mr-1 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                  </svg>
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="text-3xl font-bold text-red-600 mb-2">{insights.exploding.revenue}</div>
              <div className="text-sm text-gray-500 mb-4">Monthly Revenue</div>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">{insights.exploding.description}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Orders</span>
                <span className="font-semibold text-gray-900">{insights.exploding.orders}</span>
              </div>
            </div>
          </div>

          {/* Keywords Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full -mr-10 -mt-10 opacity-10"></div>
            <div className="relative">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                Keywords
              </h3>
              <div className="space-y-3">
                {insights.keywords.map((keyword, index) => (
                  <div key={index} className="flex items-center justify-between group bg-gray-50 rounded-lg p-2 hover:bg-blue-50 transition-colors">
                    <span className="text-sm text-gray-700 font-medium">{keyword}</span>
                    <button
                      onClick={() => copyToClipboard(keyword)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white rounded"
                      title="Copy keyword"
                    >
                      {copiedKeyword === keyword ? (
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Problems Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-400 to-pink-500 rounded-full -mr-16 -mt-16 opacity-5"></div>
            <div className="relative">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Biggest Problems</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{insights.problems}</p>
              
              {/* Problem indicators */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">High customer pain points</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Market inefficiencies</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Unmet demand</span>
                </div>
              </div>
            </div>
          </div>

          {/* Opportunities Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full -mr-16 -mt-16 opacity-5"></div>
            <div className="relative">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Market Opportunities</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{insights.opportunities}</p>
              
              {/* Opportunity indicators */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Growing market demand</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Technology enablers</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Competitive advantages</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Items */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to take action?</h2>
          <p className="text-indigo-100 mb-6 text-lg">
            Use these insights to validate your ideas, identify market gaps, and build solutions that customers actually want.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-2xl mb-3">🔍</div>
              <h3 className="font-bold mb-2">Research Further</h3>
              <p className="text-indigo-100 text-sm">Dive deeper into customer needs and market validation</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-2xl mb-3">💡</div>
              <h3 className="font-bold mb-2">Ideate Solutions</h3>
              <p className="text-indigo-100 text-sm">Brainstorm innovative approaches to solve identified problems</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="font-bold mb-2">Build & Launch</h3>
              <p className="text-indigo-100 text-sm">Create MVPs and test your solutions in the market</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
