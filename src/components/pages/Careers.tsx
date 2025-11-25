import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function Careers() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Careers at NovaOFM
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            Join our global team of talented professionals and help OnlyFans agencies scale their operations worldwide.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-amber-400 mb-2">200+</div>
              <p className="text-slate-300">Team Members</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-amber-400 mb-2">3</div>
              <p className="text-slate-300">Countries</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-amber-400 mb-2">24/7</div>
              <p className="text-slate-300">Support</p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-white mb-8">Why Work With Us</h2>
          <div className="space-y-4 mb-16">
            {[
              "Remote-first culture with flexible working hours",
              "Competitive compensation and benefits",
              "Professional development and training opportunities",
              "Work with international clients and brands",
              "Supportive team environment",
              "Career growth opportunities",
              "Modern tools and technologies",
              "Work-life balance"
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                <p className="text-slate-300 text-lg">{item}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">Open Positions</h2>
            <p className="text-xl text-slate-300 mb-6">
              We're always looking for talented virtual assistants, social media managers, and customer engagement specialists.
            </p>
            <div className="space-y-4">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Virtual Assistant</h3>
                <p className="text-slate-300 mb-3">Full-time • Remote • India, Philippines, Nigeria</p>
                <p className="text-slate-400">Manage social media, customer engagement, and administrative tasks for international clients.</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Social Media Manager</h3>
                <p className="text-slate-300 mb-3">Full-time • Remote • India, Philippines, Nigeria</p>
                <p className="text-slate-400">Create and manage social media strategies across multiple platforms for growing brands.</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Customer Support Specialist</h3>
                <p className="text-slate-300 mb-3">Full-time • Remote • India, Philippines, Nigeria</p>
                <p className="text-slate-400">Provide exceptional customer support through chat, email, and social media channels.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
