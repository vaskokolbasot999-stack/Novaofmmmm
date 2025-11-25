import BundleCard from "./BundleCard";

export default function BundlesSection() {
  const bundles = [
    {
      name: "Starter Team",
      workerCount: "10",
      price: "$50",
      priceSubtext: "total/month",
      features: [
        "10 trained virtual assistants",
        "Start within 48 hours",
        "Basic platform training",
        "Standard support"
      ],
      isPopular: false
    },
    {
      name: "Growth Team",
      workerCount: "15",
      price: "$120",
      priceSubtext: "total/month",
      features: [
        "15 trained virtual assistants",
        "Start same day (0-24h)",
        "Advanced niche training",
        "Dedicated account manager",
        "Multi-platform expertise",
        "Analytics dashboard",
        "Priority support"
      ],
      isPopular: true
    },
    {
      name: "Scale Team",
      workerCount: "25",
      price: "$250",
      priceSubtext: "total/month",
      features: [
        "25 trained virtual assistants",
        "Instant deployment (0-12h)",
        "Custom training programs",
        "Senior account manager",
        "Full platform coverage",
        "Custom analytics & reporting",
        "API integration support",
        "24/7 priority support",
        "Flexible scaling",
        "Monthly strategy calls"
      ],
      isPopular: false
    },
    {
      name: "Enterprise",
      workerCount: "30+",
      price: "$400+",
      priceSubtext: "total/month",
      features: [
        "30+ elite virtual assistants",
        "Instant deployment (0-6h)",
        "Fully customized training",
        "Dedicated success team",
        "White-label solutions",
        "Enterprise analytics suite",
        "Full API & integration support",
        "24/7 dedicated support line",
        "Unlimited team scaling",
        "Weekly strategy sessions",
        "Custom SLA agreements",
        "Executive reporting"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="bundles" className="py-16 md:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-yellow-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Choose Your <span className="text-gradient">Elite Team</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed px-4">
            Flexible bundles designed to scale with your OnlyFans agency. All packages include trained professionals ready to start immediately.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto pt-6">
          {bundles.map((bundle, index) => (
            <BundleCard
              key={index}
              {...bundle}
            />
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-full px-4 md:px-6 py-3 backdrop-blur-sm">
            <p className="text-slate-300 text-xs sm:text-sm">
              All plans include: <span className="text-amber-400 font-medium">NDA protocols</span> • <span className="text-amber-400 font-medium">Security compliance</span> • <span className="text-amber-400 font-medium">Ongoing training</span> • <span className="text-amber-400 font-medium">Performance monitoring</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
