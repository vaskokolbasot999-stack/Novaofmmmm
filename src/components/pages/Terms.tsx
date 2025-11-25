import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Terms of Service
          </h1>
          <p className="text-slate-400 mb-12">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Agreement to Terms</h2>
              <p className="text-slate-300 leading-relaxed">
                By accessing or using NovaOFM's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Use of Services</h2>
              <div className="space-y-4">
                <p className="text-slate-300 leading-relaxed">
                  You may use our services only as permitted by law and these Terms. We grant you a limited, non-exclusive, non-transferable license to access and use our services.
                </p>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">You agree not to:</h3>
                  <div className="space-y-2">
                    {[
                      "Use our services for any illegal purpose",
                      "Attempt to gain unauthorized access to our systems",
                      "Interfere with or disrupt our services",
                      "Violate any applicable laws or regulations",
                      "Infringe on intellectual property rights"
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0"></div>
                        <p className="text-slate-300">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Service Modifications</h2>
              <p className="text-slate-300 leading-relaxed">
                We reserve the right to modify or discontinue our services at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of our services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Payment Terms</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Payment terms are agreed upon individually with each client. All fees are non-refundable unless otherwise stated in your service agreement.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Limitation of Liability</h2>
              <p className="text-slate-300 leading-relaxed">
                To the maximum extent permitted by law, NovaOFM shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Termination</h2>
              <p className="text-slate-300 leading-relaxed">
                We may terminate or suspend your access to our services immediately, without prior notice, for any reason, including breach of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-white mb-4">Contact</h2>
              <p className="text-slate-300 leading-relaxed">
                If you have any questions about these Terms, please contact us through our contact page.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
