import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function Cookies() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Cookie Policy
          </h1>
          <p className="text-slate-400 mb-12">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-4">What Are Cookies</h2>
              <p className="text-slate-300 leading-relaxed">
                Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Essential Cookies</h3>
                  <p className="text-slate-300">
                    These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Analytics Cookies</h3>
                  <p className="text-slate-300">
                    These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Functionality Cookies</h3>
                  <p className="text-slate-300">
                    These cookies enable the website to remember choices you make and provide enhanced, personalized features.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Marketing Cookies</h3>
                  <p className="text-slate-300">
                    These cookies track your online activity to help us deliver more relevant advertising or limit how many times you see an ad.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">How We Use Cookies</h2>
              <div className="space-y-3">
                {[
                  "Remember your preferences and settings",
                  "Understand how you use our website",
                  "Improve our services and user experience",
                  "Analyze website traffic and performance",
                  "Deliver relevant content and advertisements",
                  "Prevent fraud and enhance security"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <p className="text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Managing Cookies</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                You can control and manage cookies through your browser settings. Most browsers allow you to refuse or accept cookies, delete existing cookies, or set preferences for certain websites.
              </p>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6">
                <p className="text-slate-300">
                  <strong className="text-white">Please note:</strong> Removing or blocking cookies may impact your user experience and some features of our website may not function properly.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Third-Party Cookies</h2>
              <p className="text-slate-300 leading-relaxed">
                We may use third-party services that also set cookies on your device. These third parties have their own privacy policies and cookie policies.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
              <p className="text-slate-300 leading-relaxed">
                If you have any questions about our use of cookies, please contact us through our contact page.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
