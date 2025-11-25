import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, MessageCircle, TrendingUp } from "lucide-react";

export default function WorkerOrigins() {
  const countries = [
    {
      name: "India",
      flag: "🇮🇳",
      image: "https://i.imgur.com/WXOG3Rm.jpeg",
      skills: [
        "English + Hindi, Tamil, Telugu",
        "Technical & analytical expertise",
        "Strong written communication",
        "Social media management",
        "Customer support excellence"
      ],
      metrics: "95% English proficiency",
      icon: Globe
    },
    {
      name: "Philippines",
      flag: "🇵🇭",
      image: "https://i.imgur.com/ChnsEnZ.jpeg",
      skills: [
        "Native English speakers",
        "Customer service specialists",
        "Social media engagement experts",
        "Cultural adaptability",
        "24/7 availability"
      ],
      metrics: "98% client satisfaction",
      icon: MessageCircle
    },
    {
      name: "Nigeria",
      flag: "🇳🇬",
      image: "https://i.imgur.com/qkLixt0.jpeg",
      skills: [
        "English + Yoruba, Igbo, Hausa",
        "Creative content creation",
        "Community building",
        "Traffic generation",
        "Multilingual capabilities"
      ],
      metrics: "97% retention rate",
      icon: TrendingUp
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Meet Some Of Our <span className="text-gradient">Workers</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Elite Workers from three continents, handpicked for their expertise, reliability, and proven track record in delivering exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {countries.map((country, index) => {
            const Icon = country.icon;
            return (
              <Card key={index} className="border border-amber-500/20 hover:border-amber-500/40 luxury-shadow hover:scale-105 transition-all duration-500 bg-gradient-to-br from-slate-900 to-slate-950 group overflow-hidden relative">
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-yellow-500/5"></div>
                </div>

                <CardHeader className="text-center pb-4 relative z-10">
                  {/* Worker Image */}
                  <div className="mb-4 mx-auto w-32 h-32 rounded-full overflow-hidden border-4 border-amber-500/30 luxury-shadow">
                    <img 
                      src={country.image}
                      alt={`${country.name} worker`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-4xl mb-2">{country.flag}</div>
                  <CardTitle className="text-2xl font-bold mb-2 text-white">{country.name}</CardTitle>
                  <Badge variant="secondary" className="text-sm bg-amber-500/20 text-amber-400 border border-amber-500/30 backdrop-blur-sm">
                    <Icon className="w-3 h-3 mr-1" />
                    {country.metrics}
                  </Badge>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ul className="space-y-3">
                    {country.skills.map((skill, skillIndex) => (
                      <li key={skillIndex} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0"></div>
                        <span className="text-slate-300 text-sm">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap gap-4 justify-center">
            <Badge variant="outline" className="px-5 py-2.5 text-sm bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border-amber-500/30 text-amber-400 backdrop-blur-sm">
              🌍 Time Zone Coverage: 24/7
            </Badge>
            <Badge variant="outline" className="px-5 py-2.5 text-sm bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border-amber-500/30 text-amber-400 backdrop-blur-sm">
              💬 Multilingual Support
            </Badge>
            <Badge variant="outline" className="px-5 py-2.5 text-sm bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border-amber-500/30 text-amber-400 backdrop-blur-sm">
              ✅ Culturally Diverse Teams
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
