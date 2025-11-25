import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function SocialMedia() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Social Media Management
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            Comprehensive social media management services to amplify your brand presence across all major platforms.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Content Planning</h3>
              <p className="text-slate-300 leading-relaxed">
                Strategic content calendars and scheduling to maintain consistent, engaging presence across all platforms.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Multi-Platform</h3>
              <p className="text-slate-300 leading-relaxed">
                Unified management across Instagram, Twitter, Facebook, LinkedIn, TikTok, and emerging platforms.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Community Building</h3>
              <p className="text-slate-300 leading-relaxed">
                Active engagement and relationship building to grow loyal, engaged communities around your brand.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Analytics & Reporting</h3>
              <p className="text-slate-300 leading-relaxed">
                Detailed performance tracking and insights to optimize your social media strategy continuously.
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-white mt-16 mb-8">What We Do</h2>
          <div className="space-y-4">
            {[
              "Content planning and scheduling",
              "Multi-platform management",
              "Engagement and community building",
              "Analytics and reporting",
              "Brand voice development",
              "Hashtag strategy and research",
              "Influencer outreach coordination",
              "Crisis management and monitoring"
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300 text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
