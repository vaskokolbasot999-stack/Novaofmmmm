import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Users, TrendingUp } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
        </div>

        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Comprehensive <span className="text-gradient">Service Coverage</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Our trained professionals specialize in three core areas to amplify your online presence
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="virtual-assistance" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-2 bg-slate-900/50 border border-amber-500/20 p-2 backdrop-blur-sm">
              <TabsTrigger 
                value="virtual-assistance" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:via-amber-600 data-[state=active]:to-yellow-500 data-[state=active]:text-slate-950 text-slate-300 py-4 text-base font-semibold transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Virtual Assistance
              </TabsTrigger>
              <TabsTrigger 
                value="customer-engagement" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:via-amber-600 data-[state=active]:to-yellow-500 data-[state=active]:text-slate-950 text-slate-300 py-4 text-base font-semibold transition-all duration-300"
              >
                <Users className="w-5 h-5 mr-2" />
                Customer Engagement
              </TabsTrigger>
              <TabsTrigger 
                value="traffic-generation" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:via-amber-600 data-[state=active]:to-yellow-500 data-[state=active]:text-slate-950 text-slate-300 py-4 text-base font-semibold transition-all duration-300"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Traffic Generation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="virtual-assistance" className="mt-8">
              <Card className="border border-amber-500/20 bg-gradient-to-br from-slate-900 to-slate-950 luxury-shadow">
                <CardHeader>
                  <CardTitle className="text-3xl text-gradient">Social Media Virtual Assistance</CardTitle>
                  <CardDescription className="text-lg text-slate-300">
                    Expert management across all major platforms
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-white">Platform Expertise</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 rounded-lg backdrop-blur-sm">
                        <h5 className="font-semibold text-amber-400 mb-2">Reddit Management</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Subreddit engagement & moderation</li>
                          <li>• Community building strategies</li>
                          <li>• Karma optimization</li>
                          <li>• Authentic conversation participation</li>
                        </ul>
                      </div>
                      <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 rounded-lg backdrop-blur-sm">
                        <h5 className="font-semibold text-amber-400 mb-2">Instagram & Threads</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Content scheduling & posting</li>
                          <li>• Story & Reel management</li>
                          <li>• Hashtag research & optimization</li>
                          <li>• DM management & responses</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-white">Additional Capabilities</h4>
                    <div className="grid md:grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Content Creation</div>
                        <div className="text-sm text-slate-400">Graphics, captions, videos</div>
                      </div>
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Analytics Tracking</div>
                        <div className="text-sm text-slate-400">Performance monitoring</div>
                      </div>
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Brand Voice</div>
                        <div className="text-sm text-slate-400">Consistent messaging</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="customer-engagement" className="mt-8">
              <Card className="border border-amber-500/20 bg-gradient-to-br from-slate-900 to-slate-950 luxury-shadow">
                <CardHeader>
                  <CardTitle className="text-3xl text-gradient">Customer Chatting & Community Engagement</CardTitle>
                  <CardDescription className="text-lg text-slate-300">
                    Build lasting relationships with your audience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-white">Engagement Services</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 rounded-lg backdrop-blur-sm">
                        <h5 className="font-semibold text-amber-400 mb-2">Live Chat Support</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Real-time customer responses</li>
                          <li>• Multi-platform chat management</li>
                          <li>• Query resolution & escalation</li>
                          <li>• 24/7 availability options</li>
                        </ul>
                      </div>
                      <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 rounded-lg backdrop-blur-sm">
                        <h5 className="font-semibold text-amber-400 mb-2">Community Building</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Forum & group moderation</li>
                          <li>• Member onboarding</li>
                          <li>• Discussion facilitation</li>
                          <li>• Conflict resolution</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-white">Key Benefits</h4>
                    <div className="grid md:grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Fast Response</div>
                        <div className="text-sm text-slate-400">&lt;2 min average</div>
                      </div>
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Multilingual</div>
                        <div className="text-sm text-slate-400">10+ languages</div>
                      </div>
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Satisfaction</div>
                        <div className="text-sm text-slate-400">98% rating</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="traffic-generation" className="mt-8">
              <Card className="border border-amber-500/20 bg-gradient-to-br from-slate-900 to-slate-950 luxury-shadow">
                <CardHeader>
                  <CardTitle className="text-3xl text-gradient">Traffic Generation Methods</CardTitle>
                  <CardDescription className="text-lg text-slate-300">
                    Ethical, sustainable growth strategies
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-white">Growth Strategies</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 rounded-lg backdrop-blur-sm">
                        <h5 className="font-semibold text-amber-400 mb-2">Organic Outreach</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Strategic platform engagement</li>
                          <li>• Influencer collaboration</li>
                          <li>• Content distribution</li>
                          <li>• Niche community participation</li>
                        </ul>
                      </div>
                      <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20 p-4 rounded-lg backdrop-blur-sm">
                        <h5 className="font-semibold text-amber-400 mb-2">Audience Building</h5>
                        <ul className="text-sm text-slate-300 space-y-1">
                          <li>• Targeted follower growth</li>
                          <li>• Engagement rate optimization</li>
                          <li>• Cross-platform promotion</li>
                          <li>• Viral content strategies</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border-l-4 border-amber-500 p-4 rounded backdrop-blur-sm">
                    <h4 className="font-semibold text-amber-400 mb-2">✓ Ethical Practices Guaranteed</h4>
                    <p className="text-sm text-slate-300">
                      All our traffic generation methods comply with platform guidelines. We focus on authentic engagement, 
                      quality interactions, and sustainable growth—no bots, fake accounts, or spam tactics.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-white">Results You Can Expect</h4>
                    <div className="grid md:grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Traffic Boost</div>
                        <div className="text-sm text-slate-400">30-50% increase</div>
                      </div>
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Engagement</div>
                        <div className="text-sm text-slate-400">2-3x improvement</div>
                      </div>
                      <div className="text-center p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                        <div className="font-semibold text-white">Conversions</div>
                        <div className="text-sm text-slate-400">20-40% uplift</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
