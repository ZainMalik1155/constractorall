import { Home, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-navy py-16 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-gold flex items-center justify-center">
                <span className="font-heading font-bold text-primary text-sm">P</span>
              </div>
              <span className="font-heading font-bold text-lg text-primary-foreground">
                Prestige<span className="text-gradient-gold">Build</span>
              </span>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              Building American homes with precision, excellence, and a commitment to quality
              that stands the test of time.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-primary-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/50">
              <li><a href="#services" className="hover:text-accent transition-colors">House Construction</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Home Remodeling</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Landscaping</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Solar Installation</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Solar Cleaning</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-primary-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/50">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-accent transition-colors">Our Projects</a></li>
              <li><a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-primary-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/50">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent" />(800) 555-1234</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent" />info@prestigebuild.com</li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-accent mt-0.5" />1234 Builder Lane, Austin, TX</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/30">© 2026 PrestigeBuild. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-primary-foreground/30">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Licensing</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
