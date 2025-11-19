import { Phone, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const companyLinks = [
    "About Us",
    "Aneo Corporate",
    "Careers",
    "Team",
    "Aneo One",
    "Aneo",
  ];

  const contactLinks = [
    "Help & Support",
    "Partner with us",
  ];

  const cities = [
    "Bangalore",
    "Gurgaon",
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Pune",
    "47 cities",
  ];

  const lifeLinks = [
    "Lorem ipsum",
    "Aneo News",
    "Snackables",
  ];

  const legalLinks = [
    "Terms & Conditions",
    "Cookie Policy",
    "Privacy Policy",
  ];

  return (
    <footer className="bg-bronze-900 text-cream-50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        {/* About Section */}
        <div className="max-w-3xl mb-12">
          <h3 className="font-playfair text-3xl text-cream-50 mb-4">RESTAURANT'S & PUBS</h3>
          <p className="text-cream-100 leading-relaxed mb-6">
            Aneo helps you discover the best restaurants for every occasion. Through the website 
            and app, you can explore over 60,000 restaurants worldwide and instantly see what's 
            available nearby.
          </p>
          <div className="flex items-center gap-3 mb-2">
            <Phone className="w-5 h-5 text-bronze-400" />
            <a href="tel:8551004444" className="text-2xl font-bold text-cream-50 hover:text-bronze-400 transition-colors">
              855 100 4444
            </a>
          </div>
          <p className="text-sm text-cream-200 ml-8">Call us, it's toll-free.</p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-bronze-700">
          {/* Company */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4 text-lg">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream-200 hover:text-bronze-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4 text-lg">Contact us</h4>
            <ul className="space-y-2">
              {contactLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream-200 hover:text-bronze-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <h5 className="font-semibold text-cream-50 mb-2">Legal</h5>
                <ul className="space-y-2">
                  {legalLinks.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-cream-200 hover:text-bronze-400 transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>

          {/* Available In */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4 text-lg">Available in:</h4>
            <ul className="space-y-2">
              {cities.map((city) => (
                <li key={city}>
                  <span className="text-cream-200 text-sm">{city}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Life at Aneo */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4 text-lg">Life at Aneo</h4>
            <ul className="space-y-2">
              {lifeLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-cream-200 hover:text-bronze-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <h5 className="font-semibold text-cream-50 mb-3">Social Links</h5>
                <div className="flex gap-3">
                  <a href="#" className="w-9 h-9 rounded-full bg-bronze-700 flex items-center justify-center hover:bg-bronze-600 transition-colors">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-bronze-700 flex items-center justify-center hover:bg-bronze-600 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-bronze-700 flex items-center justify-center hover:bg-bronze-600 transition-colors">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-bronze-700 flex items-center justify-center hover:bg-bronze-600 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-center">
          <p className="text-cream-200 text-sm">
            © {new Date().getFullYear()} Aneo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
