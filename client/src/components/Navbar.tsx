import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "首页" },
    { href: "/xingqiu", label: "知识星球" },
    { href: "/bootcamp", label: "伴学营" },
    { href: "/coaching", label: "陪跑营" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  const handleConsultationClick = () => {
    if (location === '/bootcamp') {
      const element = document.getElementById('final-cta-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    } else if (location === '/coaching') {
      const element = document.getElementById('contact-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    } else {
      // Default: Scroll to bottom
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <span className="flex items-center gap-2 font-heading text-xl font-bold hover:opacity-80 transition-opacity cursor-pointer">
              <img
                src="/image/avatar-jarvis.png"
                alt="拥有贾维斯吧"
                className="w-8 h-8 rounded-lg object-contain"
              />
              <span className="hidden sm:flex items-center gap-3">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-200 font-bold tracking-tight">
                  拥有贾维斯吧
                </span>
                <span className="w-px h-4 bg-white/20"></span>
                <span className="text-sm text-foreground/90 font-normal tracking-wide">
                  AI自动化学院
                </span>
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`
                    relative px-4 py-2 text-sm font-semibold transition-all duration-300 cursor-pointer group
                    ${isActive(link.href)
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                    }
                  `}
                >
                  {link.label}

                  {/* 悬停下划线动画 */}
                  <span className={`
                    absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-full
                    transition-all duration-300 ease-out
                    ${isActive(link.href)
                      ? 'opacity-100 scale-x-100'
                      : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    }
                  `} />

                  {/* 发光效果 */}
                  {isActive(link.href) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-full blur-sm opacity-70" />
                  )}
                </span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-primary/50"
              onClick={handleConsultationClick}
            >
              立即咨询
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground hover:bg-accent/10 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span
                    className={`
                      block px-4 py-3 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer
                      ${isActive(link.href)
                        ? 'text-foreground bg-primary/10 border-l-2 border-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                      }
                    `}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <Button
                size="sm"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 w-full mt-2"
                onClick={handleConsultationClick}
              >
                立即咨询
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
