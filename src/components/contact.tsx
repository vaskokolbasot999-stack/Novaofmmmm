import { Send, CheckCircle2, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import FAQSection from "./landing/FAQSection";
import WorkerOrigins from "./landing/WorkerOrigins";
import ServicesSection from "./landing/ServicesSection";
import Footer from "./landing/Footer";

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="text-slate-300 hover:text-amber-400"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
            <div className="text-2xl font-bold text-gradient">NovaOFM</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Page Title */}
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Let's Get Started
              </h1>
              <p className="text-xl text-slate-400">
                Ready to scale your OnlyFans agency workforce? Follow these simple steps to begin.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* How to Buy Card */}
              <Card className="border border-amber-500/20 luxury-shadow-lg bg-gradient-to-br from-slate-900 to-slate-950">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">How to Buy</CardTitle>
                  <CardDescription className="text-slate-400 space-y-2">
                    <p className="font-semibold text-amber-400 text-lg">Simple 3-Step Process:</p>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-6">
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-full flex items-center justify-center">
                        <span className="text-amber-400 font-bold">1</span>
                      </div>
                      <div>
                        <div className="font-semibold text-white mb-1">Choose Your Bundle</div>
                        <div className="text-slate-400 text-sm">Select from 10, 15, 20, or 30+ workers based on your needs</div>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-full flex items-center justify-center">
                        <span className="text-amber-400 font-bold">2</span>
                      </div>
                      <div>
                        <div className="font-semibold text-white mb-1">Message Us on Telegram</div>
                        <div className="text-slate-400 text-sm">Tell us your desired bundle and any specific requirements</div>
                      </div>
                    </li>
                    <li className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-full flex items-center justify-center">
                        <span className="text-amber-400 font-bold">3</span>
                      </div>
                      <div>
                        <div className="font-semibold text-white mb-1">Ask Questions</div>
                        <div className="text-slate-400 text-sm">We're here to help! Feel free to ask anything about our services</div>
                      </div>
                    </li>
                  </ol>

                  <div className="mt-8 pt-8 border-t border-slate-800">
                    <a
                      href="https://t.me/NovaOFM1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button
                        size="lg"
                        className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-600 hover:via-amber-700 hover:to-yellow-600 text-slate-950 py-6 text-lg font-bold luxury-shadow hover:scale-105 transition-all duration-300 border-0"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        Message Us on Telegram
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info Card */}
              <Card className="border border-amber-500/20 luxury-shadow-lg bg-gradient-to-br from-slate-900 to-slate-950">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Contact Information</CardTitle>
                  <CardDescription className="text-slate-400">
                    Reach out to us through any of these channels
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Send className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Telegram</div>
                      <a href="https://t.me/NovaOFM1" target="_blank" rel="noopener noreferrer" className="text-sm text-amber-400 hover:text-amber-300 transition-colors">
                        @NovaOFM1
                      </a>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-amber-400" />
                        <span className="text-slate-300">24/7 Coverage Available</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-amber-400" />
                        <span className="text-slate-300">Start in 0-24 Hours</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-amber-400" />
                        <span className="text-slate-300">Multilingual Teams</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-amber-400" />
                        <span className="text-slate-300">Proven Track Record</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800">
                    <p className="text-slate-400 text-sm italic">
                      "NovaOFM instantly connects you with proven VAs ready to amplify your online operations—so you can focus on growth."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bundle Quick Reference */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-white text-center mb-8">Available Bundles</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { workers: "10+ workers", name: "Starter Team", price: "$50" },
                  { workers: "15+ workers", name: "Growth Team", price: "$120", popular: true },
                  { workers: "25+ workers", name: "Scale Team", price: "$250" },
                  { workers: "30+ workers", name: "Enterprise", price: "$400+" }
                ].map((bundle) => (
                  <Card key={bundle.workers} className={`border ${bundle.popular ? 'border-amber-500/50' : 'border-slate-800'} bg-slate-900/50`}>
                    <CardContent className="pt-6 text-center">
                      {bundle.popular && (
                        <div className="mb-2">
                          <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full border border-amber-500/30">
                            Most Popular
                          </span>
                        </div>
                      )}
                      <div className="text-3xl font-bold text-white mb-1">{bundle.workers}</div>
                      <div className="text-sm text-slate-400 mb-2">{bundle.name}</div>
                      <div className="text-xl font-bold text-amber-400">{bundle.price}</div>
                      <div className="text-xs text-slate-500 mt-1">per month</div>
                      <a
                        href="https://t.me/NovaOFM1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mt-4"
                      >
                        <Button
                          size="sm"
                          className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-semibold"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Get Started
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <WorkerOrigins />
      <ServicesSection />
      <FAQSection />
      
      <Footer />
    </div>
  );
}
