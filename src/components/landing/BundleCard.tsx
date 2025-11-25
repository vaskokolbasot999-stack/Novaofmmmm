import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface BundleCardProps {
  name: string;
  workerCount: string;
  price: string;
  priceSubtext?: string;
  features: string[];
  isPopular?: boolean;
}

export default function BundleCard({
  name,
  workerCount,
  price,
  priceSubtext = "per month",
  features,
  isPopular = false
}: BundleCardProps) {
  return (
    <Card 
      className={cn(
        "relative transition-all duration-500 hover:scale-105 border group overflow-hidden bg-gradient-to-br",
        isPopular 
          ? "border-amber-500/50 luxury-shadow-lg scale-105 from-slate-900 to-slate-950" 
          : "border-slate-800 hover:border-amber-500/30 luxury-shadow from-slate-950 to-slate-900"
      )}
    >
      {/* Luxury glow effect */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        isPopular && "opacity-50"
      )}>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-yellow-500/5"></div>
      </div>

      <CardHeader className="text-center pb-8 pt-10 relative z-10">
        {isPopular && (
          <div className="mb-3">
            <Badge className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 text-slate-950 px-6 py-1.5 text-sm font-bold luxury-shadow border-0 whitespace-nowrap">
              Most Popular
            </Badge>
          </div>
        )}
        <div className="mb-4">
          <Badge 
            variant="outline" 
            className={cn(
              "text-lg px-5 py-2 font-bold border-2 backdrop-blur-sm",
              isPopular ? "border-amber-500/50 text-amber-400 bg-amber-500/10" : "border-slate-700 text-slate-300 bg-slate-800/50"
            )}
          >
            {workerCount} Workers
          </Badge>
        </div>
        <CardTitle className="text-3xl font-bold mb-2 text-white">{name}</CardTitle>
        <CardDescription className="text-5xl font-bold text-gradient mt-6">
          {price}
          <span className="text-base font-normal text-slate-400 ml-2">
            {priceSubtext}
          </span>
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4 relative z-10">
        <ul className="space-y-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className={cn(
                "rounded-full p-1.5 mt-0.5 border",
                isPopular ? "bg-amber-500/20 border-amber-500/30" : "bg-slate-800 border-slate-700"
              )}>
                <Check className={cn(
                  "w-4 h-4",
                  isPopular ? "text-amber-400" : "text-slate-400"
                )} />
              </div>
              <span className="text-slate-300 text-sm leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      
      <CardFooter className="pt-8 pb-8 relative z-10">
        <a
          href="https://t.me/NovaOFM1"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          <Button 
            className={cn(
              "w-full py-7 text-lg font-bold transition-all duration-300 border-0",
              isPopular 
                ? "bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-600 hover:via-amber-700 hover:to-yellow-600 text-slate-950 luxury-shadow hover:scale-105" 
                : "bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 text-amber-400 border border-amber-500/30 hover:border-amber-500/50"
            )}
          >
            <Send className="w-5 h-5 mr-2" />
            Hire Now
          </Button>
        </a>
      </CardFooter>
    </Card>
  );
}
