import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-brand-gray/10 border-t border-white/10 pt-20 pb-10 px-6 mt-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg"></div>
              <span className="font-bold text-xl tracking-tight leading-tight">
                APEX HERITAGE<br/>SOLUTIONS
              </span>
            </div>
            <p className="text-brand-text-muted">
              Global Security. Unmatched Expertise. Total Protection.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-brand-text-muted">
              <li><Link to="/" className="hover:text-brand-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-primary transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-brand-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/global-operations" className="hover:text-brand-primary transition-colors">Global Operations</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-brand-text-muted">
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Cybersecurity</Link></li>
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Physical Security</Link></li>
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Intelligence</Link></li>
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Consulting</Link></li>
              <li><Link to="/services" className="hover:text-brand-primary transition-colors">Crisis Response</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-brand-text-muted">
              <li><a href="mailto:Support@theapexheritage.com" className="hover:text-brand-primary transition-colors">Support@theapexheritage.com</a></li>
              <li><a href="tel:2023434453" className="hover:text-brand-primary transition-colors">202 343 4453</a></li>
              <li className="pt-4 border-t border-white/10">
                <span className="block font-semibold text-brand-white mb-1">Global Headquarters</span>
                Washington, D.C., USA
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-brand-text-muted">
          <p className="mb-4 md:mb-0">
            © 2026 APEX HERITAGE SOLUTIONS. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-brand-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-white transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
