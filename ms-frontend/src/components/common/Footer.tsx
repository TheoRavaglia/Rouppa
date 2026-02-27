import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleNavigation = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer
      className="mt-auto"
      style={{ backgroundColor: 'rgb(70, 38, 20)', color: 'white' }}
    >
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div>
            <h3
              style={{
                fontFamily: "'Noto Serif Display', serif",
                fontWeight: 'bold',
                fontStyle: 'italic',
                fontSize: '2rem',
                marginBottom: '1rem',
              }}
            >
              Rouppa
            </h3>
            <p className="text-white/80 text-sm mb-4">
              Your premier destination for sustainable fashion and premium clothing. 
              Connecting buyers with verified stores and individual sellers.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition text-white/70 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition text-white/70 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition text-white/70 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNavigation('/catalog')}
                  className="text-white/80 hover:text-white transition"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/thrift')}
                  className="text-white/80 hover:text-white transition"
                >
                  Thrift Store
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/about')}
                  className="text-white/80 hover:text-white transition"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="text-white/80 hover:text-white transition"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/faq')}
                  className="text-white/80 hover:text-white transition"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-white">
              Support
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNavigation('/help')}
                  className="text-white/80 hover:text-white transition"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/shipping')}
                  className="text-white/80 hover:text-white transition"
                >
                  Shipping Info
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/returns')}
                  className="text-white/80 hover:text-white transition"
                >
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/privacy')}
                  className="text-white/80 hover:text-white transition"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('/terms')}
                  className="text-white/80 hover:text-white transition"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-white">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex items-center gap-2 text-white/80">
                <Mail className="h-4 w-4 text-white/60" />
                support@rouppa.com
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Phone className="h-4 w-4 text-white/60" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2 text-white/80">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-white/60" />
                123 Fashion Street, NY 10001
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <h5 className="font-semibold mb-2 text-sm">Subscribe to Newsletter</h5>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-md text-sm text-black focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-md transition bg-white hover:bg-white/90"
                  style={{ color: 'rgb(70, 38, 20)' }}
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t py-6"
        style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>© 2026 Rouppa. All rights reserved.</p>
            <div className="flex gap-6">
              <button
                onClick={() => handleNavigation('/privacy')}
                className="hover:text-white transition"
              >
                Privacy
              </button>
              <button
                onClick={() => handleNavigation('/terms')}
                className="hover:text-white transition"
              >
                Terms
              </button>
              <button
                onClick={() => handleNavigation('/cookies')}
                className="hover:text-white transition"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}