import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, MessageCircle, Globe, Share2, Rss } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <ShieldCheck size={32} className="text-accent" />
              <span className="font-bold text-2xl text-white tracking-tight">Vemath Bharat</span>
            </Link>
            <p className="mb-6 leading-relaxed">
              We provide comprehensive insurance solutions to secure your future. Trust, transparency, and tailored protection for you and your business.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Rss size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Our Services</Link></li>
              <li><Link to="/get-quote" className="hover:text-accent transition-colors">Get A Quote</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Insurance Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Top Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/services/motor-insurance" className="hover:text-accent transition-colors">Motor Insurance</Link></li>
              <li><Link to="/services/health-insurance" className="hover:text-accent transition-colors">Health Insurance</Link></li>
              <li><Link to="/services/life-insurance" className="hover:text-accent transition-colors">Life Insurance</Link></li>
              <li><Link to="/services/home-insurance" className="hover:text-accent transition-colors">Home Insurance</Link></li>
              <li><Link to="/services/marine-insurance" className="hover:text-accent transition-colors">Marine Insurance</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-1" size={20} />
                <span>Rathnam Complex, 54/19, Dharmapuri Main road, Omalur bus Stand, Omalur, Salem, Tamilnadu 636455</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={20} />
                <span>+91 63816 81556</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent shrink-0" size={20} />
                <span>connect@vemathbharathinsurance.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Vemath Bharat Insurance Marketing Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
