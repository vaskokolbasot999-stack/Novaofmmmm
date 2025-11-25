import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function VirtualAssistance() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Virtual Assistance
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            Our virtual assistants specialize in Reddit, Threads, and Instagram management, helping you build authentic engagement and grow your online presence.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Reddit Management</h3>
              <p className="text-slate-300 leading-relaxed">
                Expert community engagement, post scheduling, and authentic interaction to build your brand presence on Reddit.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Threads Engagement</h3>
              <p className="text-slate-300 leading-relaxed">
                Strategic content creation and community building on Meta's Threads platform for maximum reach.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Instagram Growth</h3>
              <p className="text-slate-300 leading-relaxed">
                Professional post scheduling, story management, and engagement strategies to grow your Instagram presence.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Brand Voice</h3>
              <p className="text-slate-300 leading-relaxed">
                Consistent brand messaging across all platforms with trained VAs who understand your unique voice.
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-white mt-16 mb-8">What We Offer</h2>
          <div className="space-y-4">
            {[
              "Reddit community management and engagement",
              "Threads content creation and interaction",
              "Instagram post scheduling and engagement",
              "Brand voice consistency across platforms",
              "Analytics and performance tracking",
              "24/7 monitoring and response",
              "Content calendar management",
              "Hashtag research and optimization"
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
