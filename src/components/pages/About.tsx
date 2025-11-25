import PageHeader from "@/components/landing/PageHeader";
import Footer from "@/components/landing/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <PageHeader />
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            About NovaOFM
          </h1>
          <p className="text-2xl text-slate-300 mb-16 leading-relaxed">
            NovaOFM is your trusted partner for scalable OnlyFans agency workforce solutions, connecting agencies with top-tier virtual assistants from India, the Philippines, and Nigeria.
          </p>
          
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-12 mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-xl text-slate-300 leading-relaxed">
              We empower OnlyFans agencies to scale rapidly by providing access to trained, reliable, and skilled virtual assistants who can start contributing to your success within 0-24 hours. Our mission is to bridge the gap between growing agencies and exceptional remote talent worldwide.
            </p>
          </div>

          <h2 className="text-4xl font-bold text-white mb-8">Why Choose NovaOFM</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {[
              { title: "Immediate Availability", desc: "Pre-trained professionals ready to start within 0-24 hours" },
              { title: "24/7 Coverage", desc: "Round-the-clock support across multiple time zones" },
              { title: "Multilingual Teams", desc: "English + local language capabilities for global reach" },
              { title: "Proven Track Record", desc: "200+ workers deployed with 98% client retention" },
              { title: "Flexible Scaling", desc: "Scale up or down based on your agency needs" },
              { title: "Dedicated Support", desc: "Account managers to ensure smooth operations" }
            ].map((item, index) => (
              <div key={index} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
