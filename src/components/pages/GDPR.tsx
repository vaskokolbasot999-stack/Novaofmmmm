import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function GDPR() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            GDPR Compliance
          </h1>
          <p className="text-slate-400 mb-12">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Your Rights Under GDPR</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                If you are a resident of the European Economic Area (EEA), you have certain data protection rights under the General Data Protection Regulation (GDPR). NovaOFM is committed to protecting your personal data and respecting your privacy rights.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Data Protection Rights</h2>
              <div className="space-y-4">
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Right to Access</h3>
                  <p className="text-slate-300">
                    You have the right to request copies of your personal data. We may charge a small fee for this service.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Right to Rectification</h3>
                  <p className="text-slate-300">
                    You have the right to request that we correct any information you believe is inaccurate or complete information you believe is incomplete.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Right to Erasure</h3>
                  <p className="text-slate-300">
                    You have the right to request that we erase your personal data, under certain conditions.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Right to Restrict Processing</h3>
                  <p className="text-slate-300">
                    You have the right to request that we restrict the processing of your personal data, under certain conditions.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Right to Data Portability</h3>
                  <p className="text-slate-300">
                    You have the right to request that we transfer the data we have collected to another organization, or directly to you, under certain conditions.
                  </p>
                </div>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Right to Object</h3>
                  <p className="text-slate-300">
                    You have the right to object to our processing of your personal data, under certain conditions.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Legal Basis for Processing</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                We process your personal data based on the following legal grounds:
              </p>
              <div className="space-y-3">
                {[
                  "Your consent for specific processing activities",
                  "Performance of a contract with you",
                  "Compliance with legal obligations",
                  "Protection of vital interests",
                  "Legitimate interests pursued by us or a third party"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                    <p className="text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Data Retention</h2>
              <p className="text-slate-300 leading-relaxed">
                We will retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">International Data Transfers</h2>
              <p className="text-slate-300 leading-relaxed">
                Your information may be transferred to and maintained on computers located outside of your country where data protection laws may differ. We ensure appropriate safeguards are in place for such transfers.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Exercising Your Rights</h2>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6">
                <p className="text-slate-300 mb-4">
                  To exercise any of these rights, please contact us through our contact page. We will respond to your request within 30 days.
                </p>
                <p className="text-slate-300">
                  You also have the right to lodge a complaint with a supervisory authority if you believe we have not complied with GDPR requirements.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Contact Our Data Protection Officer</h2>
              <p className="text-slate-300 leading-relaxed">
                If you have any questions about our GDPR compliance or wish to exercise your rights, please contact our Data Protection Officer through our contact page.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
