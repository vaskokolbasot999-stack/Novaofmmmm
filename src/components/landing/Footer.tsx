import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-950 to-slate-900 text-slate-300 py-16 border-t border-amber-500/20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-500 rounded-xl flex items-center justify-center luxury-shadow">
                <span className="text-slate-950 font-bold text-xl">N</span>
              </div>
              <span className="text-2xl font-bold text-white">NovaOFM</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your trusted partner for scalable OnlyFans agency workforce solutions. Connecting agencies with top-tier virtual assistants worldwide.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/virtual-assistance" className="hover:text-amber-400 transition-colors duration-300">Virtual Assistance</Link></li>
              <li><Link to="/customer-engagement" className="hover:text-amber-400 transition-colors duration-300">Customer Engagement</Link></li>
              <li><Link to="/traffic-generation" className="hover:text-amber-400 transition-colors duration-300">Traffic Generation</Link></li>
              <li><Link to="/social-media" className="hover:text-amber-400 transition-colors duration-300">Social Media Management</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-amber-400 transition-colors duration-300">About Us</Link></li>
              <li><Link to="/ceo" className="hover:text-amber-400 transition-colors duration-300">About the CEO</Link></li>
              <li><Link to="/careers" className="hover:text-amber-400 transition-colors duration-300">Careers</Link></li>
              <li><Link to="/blog" className="hover:text-amber-400 transition-colors duration-300">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>


        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-500/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © {currentYear} NovaOFM. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
