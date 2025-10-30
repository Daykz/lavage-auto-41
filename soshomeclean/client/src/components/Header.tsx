import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone } from 'lucide-react';
import logo from '@assets/stock_images/sgc-logo1.svg';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/prestations', label: 'Prestations' },
    { href: '/tarifs', label: 'Tarifs' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) => location === href;

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-primary via-primary/95 to-primary/90 text-white border-b border-white/10 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex hover-elevate h-full py-2">
            <img src={logo} alt="S.O.S Home Clean Logo" className="h-full w-auto object-contain block" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <Button
                  variant="ghost"
                  className={`font-medium ${isActive(item.href) ? 'bg-accent text-white hover:bg-accent/90' : 'text-white/90 hover:bg-white/10 hover:text-white'}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-white/90" />
              <span className="font-medium text-white">06 12 34 56 78</span>
            </div>
            <Link href="/contact">
              <Button
                variant="secondary"
                className="font-medium hover:bg-white/90 transition-colors"
                data-testid="button-header-contact"
              >
                Nous contacter
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-primary/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-primary/20 mt-2 pt-4">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  <Button
                    variant="ghost"
                    className={`w-full justify-start font-medium ${isActive(item.href) ? 'bg-primary text-white hover:bg-primary/90' : 'text-foreground hover:bg-primary/10'}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <div className="pt-2 border-t border-primary/20">
                <div className="flex items-center space-x-2 text-sm mb-3 px-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="font-medium">06 12 34 56 78</span>
                </div>
                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    className="w-full font-medium"
                    data-testid="button-mobile-contact"
                  >
                    Nous contacter
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}