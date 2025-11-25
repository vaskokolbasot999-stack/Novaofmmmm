import { CheckCircle2, Users, Rocket } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: CheckCircle2,
      title: "Choose Your Plan",
      description: "Select the bundle size that fits your needs. From 10 to 30+ trained professionals ready to deploy.",
      color: "blue"
    },
    {
      icon: Users,
      title: "Get Matched",
      description: "We match you with pre-vetted, trained assistants specialized in your industry and platforms within 24 hours.",
      color: "teal"
    },
    {
      icon: Rocket,
      title: "Start Same Day",
      description: "Your team begins work immediately—most deployments happen within 0-24 hours. Full onboarding, training materials, and dedicated support included.",
      color: "orange"
    }
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed px-4">
            Get your OnlyFans agency team up and running in three simple steps
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connection lines for desktop */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/30 via-amber-500/30 to-amber-500/30 -z-10"></div>

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center group">
                    {/* Step number badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-500 text-slate-950 rounded-full flex items-center justify-center font-bold text-lg z-10 luxury-shadow">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div className="w-32 h-32 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-full flex items-center justify-center mb-8 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                      <div className="w-24 h-24 bg-gradient-to-br from-slate-900 to-slate-950 rounded-full flex items-center justify-center border border-amber-500/20">
                        <Icon className="w-12 h-12 text-amber-400" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
