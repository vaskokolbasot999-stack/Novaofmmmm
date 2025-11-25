import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onGetStarted?: () => void;
}

export default function Header({ onGetStarted }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Bundles", id: "bundles", type: "scroll" },
    { label: "How It Works", id: "how-it-works", type: "scroll" },
    { label: "Services", id: "services", type: "scroll" },
    { label: "FAQ", id: "faq", type: "scroll" },
    { label: "About the CEO", id: "/ceo", type: "link" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/95 backdrop-blur-xl luxury-shadow py-3 border-b border-amber-500/20"
          : "bg-slate-950/80 backdrop-blur-md py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="https://i.imgur.com/KUD5g1B.png"
              alt="NovaOFM logo"
              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl object-cover bg-slate-900 border border-emerald-400/70"
            />
            <span className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">NovaOFM</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => item.type === "link" ? navigate(item.id) : scrollToSection(item.id)}
                className="text-slate-300 hover:text-amber-400 font-medium transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-600 hover:via-amber-700 hover:to-yellow-600 text-slate-950 px-8 font-bold border-0 luxury-shadow hover:scale-105 transition-all duration-300"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-amber-400" />
            ) : (
              <Menu className="w-6 h-6 text-amber-400" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-amber-500/20 pt-4">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => item.type === "link" ? navigate(item.id) : scrollToSection(item.id)}
                  className="text-slate-300 hover:text-amber-400 font-medium text-left transition-colors duration-300"
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => {
                  onGetStarted?.();
                  setIsMobileMenuOpen(false);
                }}
                className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 hover:from-amber-600 hover:via-amber-700 hover:to-yellow-600 text-slate-950 w-full font-bold border-0"
              >
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
