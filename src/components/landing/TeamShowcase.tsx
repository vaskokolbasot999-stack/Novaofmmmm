import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export default function TeamShowcase() {
  const workers = [
    {
      name: "Priya Sharma",
      role: "Senior Social Media Manager",
      location: "India 🇮🇳",
      image: "https://i.imgur.com/WXOG3Rm.jpeg",
      specialties: ["Instagram", "Content Strategy", "Analytics"],
      rating: 5.0,
      teams: 45
    },
    {
      name: "Carlos Rodriguez",
      role: "Community Engagement Lead",
      location: "Philippines 🇵🇭",
      image: "https://i.imgur.com/ChnsEnZ.jpeg",
      specialties: ["Reddit", "Discord", "Customer Support"],
      rating: 5.0,
      teams: 60
    },
    {
      name: "Amara Okafor",
      role: "Traffic Generation Expert",
      location: "Nigeria 🇳🇬",
      image: "https://i.imgur.com/qkLixt0.jpeg",
      specialties: ["SEO", "Outreach", "Growth Hacking"],
      rating: 5.0,
      teams: 52
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-yellow-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Meet Our <span className="text-gradient">Elite Team</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Every bundle includes access to our top-tier professionals with proven track records
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {workers.map((worker, index) => (
            <Card 
              key={index} 
              className="border border-amber-500/20 hover:border-amber-500/40 luxury-shadow hover:scale-105 transition-all duration-500 bg-gradient-to-br from-slate-900 to-slate-950 group overflow-hidden"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-yellow-500/5"></div>
              </div>

              <CardContent className="p-6 relative z-10">
                {/* Image */}
                <div className="relative mb-6">
                  <div className="w-full aspect-square rounded-2xl overflow-hidden border-2 border-amber-500/30 luxury-shadow">
                    <img 
                      src={worker.image} 
                      alt={worker.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Rating badge */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 text-slate-950 px-4 py-1.5 rounded-full flex items-center gap-1 luxury-shadow font-bold text-sm">
                    <Star className="w-4 h-4 fill-current" />
                    {worker.rating}
                  </div>
                </div>

                {/* Info */}
                <div className="text-center space-y-3">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{worker.name}</h3>
                    <p className="text-amber-400 text-sm font-medium">{worker.role}</p>
                    <p className="text-slate-400 text-sm mt-1">{worker.location}</p>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {worker.specialties.map((specialty, idx) => (
                      <Badge 
                        key={idx}
                        variant="outline" 
                        className="text-xs bg-amber-500/10 text-amber-400 border-amber-500/30"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="pt-4 border-t border-slate-700">
                    <div className="text-slate-300 text-sm">
                      Worked with <span className="text-amber-400 font-bold">{worker.teams}+</span> teams
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-slate-300 text-lg">
            All workers are <span className="text-amber-400 font-semibold">vetted, trained, and ready</span> to join your team
          </p>
        </div>
      </div>
    </section>
  );
}
