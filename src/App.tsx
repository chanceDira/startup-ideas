import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SitePage from "./pages/SitePage";
import InsightsPage from "./pages/InsightsPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md h-16 flex justify-between items-center border-b border-white/20 shadow-lg px-6">
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Startup Ideas Explorer
          </h2>
          <SignOutButton />
        </header>
        <main className="flex-1">
          <Content />
        </main>
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            },
          }}
        />
      </div>
    </Router>
  );
}

function Content() {
  const loggedInUser = useQuery(api.auth.loggedInUser);

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="relative">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <div className="absolute inset-0 rounded-full bg-blue-100 animate-ping opacity-20"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Authenticated>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/site/:siteSlug" element={<SitePage />} />
          <Route path="/site/:siteSlug/:categorySlug/:nicheSlug" element={<InsightsPage />} />
        </Routes>
      </Authenticated>
      
      <Unauthenticated>
        <div className="flex items-center justify-center min-h-[500px] p-8">
          <div className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl mb-6 shadow-2xl">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-4">
                Startup Ideas Explorer
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Discover opportunities across the web's most valuable platforms
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
              <SignInForm />
            </div>
          </div>
        </div>
      </Unauthenticated>
    </div>
  );
}
