import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import CalendlyButton from '@/components/CalendlyButton';
import logo from '@assets/stock_images/scc-logo5.svg';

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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-foreground border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex hover-elevate h-full py-2">
            <img src={logo} alt="S.O.S Car Clean Logo" className="h-full w-auto object-cover block" />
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
                  className={`font-medium ${isActive(item.href) ? 'bg-gradient-to-r from-primary to-accent text-white hover:opacity-90' : 'text-foreground/80 hover:bg-primary/5 hover:text-foreground'}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground">06 12 34 56 78</span>
            </div>
            <CalendlyButton
              text="Réserver"
              variant="default"
              className="font-medium bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-white"
              data-testid="button-header-reservation"
            />
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-accent/10 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 bg-gradient-to-b from-primary/5 to-accent/5 border-t border-primary/10 mt-2 pt-4 rounded-b-2xl">
            <nav className="flex flex-col space-y-2 px-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  <Button
                    variant="ghost"
                    className={`w-full justify-start font-medium rounded-xl ${isActive(item.href) ? 'bg-gradient-to-r from-primary to-accent text-white shadow-md' : 'text-foreground hover:bg-white/60'}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <div className="pt-2 border-t border-primary/10 mt-2">
                <div className="flex items-center space-x-2 text-sm mb-3 px-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium text-foreground">06 12 34 56 78</span>
                </div>
                <div onClick={() => setIsMenuOpen(false)}>
                  <CalendlyButton
                    text="Réserver maintenant"
                    className="w-full font-medium bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white shadow-lg"
                    data-testid="button-mobile-reservation"
                  />
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
