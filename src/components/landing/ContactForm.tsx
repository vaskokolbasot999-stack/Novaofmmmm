import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Send, Phone, MapPin } from "lucide-react";

export default function ContactForm() {
  const navigate = useNavigate();

  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/3 w-64 h-64 md:w-96 md:h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 md:w-96 md:h-96 bg-yellow-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
              Ready to Scale Your <span className="text-gradient">Agency?</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-6 leading-relaxed px-4">
              NovaOFM instantly connects you with proven VAs ready to amplify your OnlyFans agency operations—so you can focus on growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border border-amber-500/20 bg-gradient-to-br from-slate-900 to-slate-950 luxury-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Get in Touch</CardTitle>
                  <CardDescription className="text-slate-400">We're here to help you succeed</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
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
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Phone</div>
                      <div className="text-sm text-slate-400">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Global Offices</div>
                      <div className="text-sm text-slate-400">India • Philippines • Nigeria</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-500 text-slate-950 p-6 rounded-xl luxury-shadow">
                <h3 className="font-bold text-lg mb-2">Quick Response Guarantee</h3>
                <p className="text-sm text-slate-900">
                  We respond to all inquiries within 24 hours. Urgent needs? Call us directly for immediate assistance.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border border-amber-500/20 luxury-shadow-lg bg-gradient-to-br from-slate-900 to-slate-950">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">How to Buy</CardTitle>
                  <CardDescription className="text-slate-400 space-y-2">
                    <p className="font-semibold text-amber-400">Simple 3-Step Process:</p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-300">
                      <li>Choose your desired bundle from the options above</li>
                      <li>
                        <a 
                          href="https://t.me/NovaOFM1" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-amber-400 hover:text-amber-300 transition-colors font-semibold underline"
                        >
                          Send us a message on Telegram
                        </a> with your bundle choice
                      </li>
                      <li>Feel free to ask any questions - we're here to help!</li>
                    </ol>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Button
                      size="lg"
                      onClick={() => navigate("/contact")}
                      className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-600 hover:via-amber-700 hover:to-yellow-600 text-slate-950 px-8 py-6 text-lg font-bold luxury-shadow hover:scale-105 transition-all duration-300 border-0"
                    >
                      <Send className="w-6 h-6" />
                      Get Started Now
                    </Button>
                    <p className="text-slate-400 mt-6 text-sm">
                      Click the button above to view contact options and start your journey
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
