import { Button } from "@/components/ui/button";
import { ArrowRight, Globe2 } from "lucide-react";

interface HeroProps {
  onGetStarted?: () => void;
  onViewBundles?: () => void;
}

export default function Hero({ onGetStarted, onViewBundles }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-24 md:pt-32 pb-20 md:pb-40 overflow-hidden">
      {/* Luxury background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-amber-500/10 rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-yellow-500/10 rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 text-amber-400 px-5 py-2.5 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
                <Globe2 className="w-4 h-4" />
                <span>Elite OFM Agencies Worldwide</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
                Your Elite OnlyFans Agency Team is{" "}
                <span className="text-gradient">
                  Ready to Launch
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-300 mb-8 md:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Get 10-30+ trained virtual assistants from India, the Philippines & Nigeria – ready to amplify your OnlyFans agency's social media, customer chatting, and traffic generation starting same day (0-24h deployment)
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-600 hover:via-amber-700 hover:to-yellow-600 text-slate-950 px-10 py-7 text-lg font-semibold luxury-shadow-lg hover:scale-105 transition-all duration-300 border-0"
                  onClick={onGetStarted}
                >
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-amber-500/30 text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/50 px-10 py-7 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
                  onClick={onViewBundles}
                >
                  View Bundles
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 md:mt-16 flex flex-wrap gap-4 md:gap-8 justify-center lg:justify-start">
                <div className="flex items-center gap-2 md:gap-3 text-slate-200">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <span className="text-amber-400 font-bold text-base md:text-lg">24/7</span>
                  </div>
                  <span className="font-medium text-sm md:text-base">Coverage</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-slate-200">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <span className="text-amber-400 font-bold text-base md:text-lg">0-24h</span>
                  </div>
                  <span className="font-medium text-sm md:text-base">Same Day Start</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-slate-200">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Globe2 className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
                  </div>
                  <span className="font-medium text-sm md:text-base">Multilingual</span>
                </div>
              </div>
            </div>

            {/* Stats cards */}
            <div className="flex flex-col gap-4 md:gap-6 mt-8 lg:mt-0">
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/20 rounded-2xl luxury-shadow p-6 md:p-8 backdrop-blur-xl">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">200+</div>
                <div className="text-sm md:text-base text-slate-400">Workers Deployed</div>
              </div>
              
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/20 rounded-2xl luxury-shadow p-6 md:p-8 backdrop-blur-xl">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">98%</div>
                <div className="text-sm md:text-base text-slate-400">Client Retention</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
