import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function TrafficGeneration() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Traffic Generation
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            Drive quality traffic to your platforms through ethical outreach and strategic engagement methods.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Ethical Outreach</h3>
              <p className="text-slate-300 leading-relaxed">
                Strategic, authentic outreach campaigns that build genuine connections and drive sustainable traffic growth.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Platform Engagement</h3>
              <p className="text-slate-300 leading-relaxed">
                Targeted engagement across social platforms to increase visibility and drive qualified traffic to your site.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Content Distribution</h3>
              <p className="text-slate-300 leading-relaxed">
                Strategic content promotion and distribution to reach your target audience where they are most active.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Performance Tracking</h3>
              <p className="text-slate-300 leading-relaxed">
                Comprehensive analytics and optimization to maximize ROI and continuously improve traffic quality.
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-white mt-16 mb-8">Our Methods</h2>
          <div className="space-y-4">
            {[
              "Ethical outreach campaigns",
              "Strategic platform engagement",
              "Content distribution and promotion",
              "Influencer collaboration coordination",
              "Performance tracking and optimization",
              "Audience targeting and segmentation",
              "Conversion rate optimization",
              "Multi-channel traffic strategies"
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
