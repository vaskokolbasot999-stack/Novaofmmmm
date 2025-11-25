import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function CustomerEngagement() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Customer Engagement
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            Build meaningful relationships with your audience through professional customer chatting and community engagement services.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">24/7 Support</h3>
              <p className="text-slate-300 leading-relaxed">
                Round-the-clock customer support across multiple time zones to ensure your customers always get help when they need it.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Community Management</h3>
              <p className="text-slate-300 leading-relaxed">
                Professional moderation and engagement to build thriving communities around your brand.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Live Chat</h3>
              <p className="text-slate-300 leading-relaxed">
                Instant response to customer inquiries through live chat support on your website and social platforms.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Feedback Collection</h3>
              <p className="text-slate-300 leading-relaxed">
                Systematic gathering and analysis of customer feedback to improve your products and services.
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-white mt-16 mb-8">Our Services</h2>
          <div className="space-y-4">
            {[
              "24/7 customer support and live chat",
              "Community moderation and management",
              "Response to comments and messages",
              "Customer feedback collection and analysis",
              "Relationship building and retention strategies",
              "Multi-channel support coordination",
              "Customer satisfaction tracking",
              "Escalation management"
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
