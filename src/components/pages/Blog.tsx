import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            NovaOFM Blog
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            Stay updated with the latest insights on OnlyFans agency workforce management, virtual assistance, and scaling your agency operations.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-amber-500/50 transition-colors cursor-pointer">
              <div className="text-amber-400 text-sm font-semibold mb-3">REMOTE WORK</div>
              <h3 className="text-2xl font-bold text-white mb-4">The Future of Remote Workforce Management</h3>
              <p className="text-slate-300 mb-4">
                Discover how OnlyFans agencies are leveraging global talent to scale operations and reduce costs while maintaining quality.
              </p>
              <div className="text-slate-400 text-sm">Coming Soon</div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-amber-500/50 transition-colors cursor-pointer">
              <div className="text-amber-400 text-sm font-semibold mb-3">SOCIAL MEDIA</div>
              <h3 className="text-2xl font-bold text-white mb-4">Scaling Social Media with Virtual Assistants</h3>
              <p className="text-slate-300 mb-4">
                Learn how to effectively manage multiple social media accounts with trained virtual assistants.
              </p>
              <div className="text-slate-400 text-sm">Coming Soon</div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-amber-500/50 transition-colors cursor-pointer">
              <div className="text-amber-400 text-sm font-semibold mb-3">CUSTOMER SERVICE</div>
              <h3 className="text-2xl font-bold text-white mb-4">24/7 Customer Support: A Complete Guide</h3>
              <p className="text-slate-300 mb-4">
                How to provide round-the-clock customer support without breaking the bank using remote teams.
              </p>
              <div className="text-slate-400 text-sm">Coming Soon</div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-amber-500/50 transition-colors cursor-pointer">
              <div className="text-amber-400 text-sm font-semibold mb-3">CASE STUDY</div>
              <h3 className="text-2xl font-bold text-white mb-4">How We Helped a Startup Scale to 100K Users</h3>
              <p className="text-slate-300 mb-4">
                Real success stories from businesses that scaled their operations with NovaOFM's remote workforce.
              </p>
              <div className="text-slate-400 text-sm">Coming Soon</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-xl text-slate-300 mb-6">
              Our blog is currently under development. Check back soon for articles on best practices, case studies, and industry insights.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
