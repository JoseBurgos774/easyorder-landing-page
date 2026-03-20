"use client";

import { Button } from "@/components/ui/button";
import { useAuthModalSafe } from "@/contexts/AuthModalContext";
import { getCentralizedActiveSession } from "@/lib/api/auth";
import {
  getDestinationByKnownApp,
  getDestinationByRole,
  sanitizeNextPath,
} from "@/lib/auth/portal-routing";
import {
  trackCBQLoginAttempt,
  trackCBQMobileMenuToggle,
  trackCBQNavigation,
} from "@/lib/signals-gateway";
import { trackSignupStarted } from "@/lib/rybbit-tracking";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Funciones", href: "/funciones", isAnchor: false },
  { label: "Planes", href: "/precios", isAnchor: false },
  { label: "Documentación", href: "/docs", isAnchor: false },
  { label: "Capacitación", href: "/capacitacion", isAnchor: false },
  { label: "Ayuda", href: "/centro-de-ayuda", isAnchor: false },
];

export default function Navbar() {
  const authModal = useAuthModalSafe();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResolvingLogin, setIsResolvingLogin] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string,
  ) => {
    // Track navigation click en Signals Gateway
    trackCBQNavigation({
      linkText: label,
      linkType: "nav_menu",
      destination: href,
    });

    // Si no estamos en home, dejar que el link navegue
    if (pathname !== "/") {
      setIsMobileMenuOpen(false);
      return;
    }

    e.preventDefault();
    const hash = href.replace("/", "");
    const target = document.querySelector(hash);

    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLinkClick = (label: string, href: string) => {
    // Track navigation click en Signals Gateway
    trackCBQNavigation({
      linkText: label,
      linkType: "nav_menu",
      destination: href,
    });

    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  };

  const handleMenuToggle = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);

    // Track mobile menu toggle
    trackCBQMobileMenuToggle(newState ? "open" : "close");
  };

  const handleLoginClick = async (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    if (isResolvingLogin) return;

    setIsResolvingLogin(true);

    // Track login attempt
    trackCBQLoginAttempt({ source: "navbar" });
    trackCBQNavigation({
      linkText: "Ingresar",
      linkType: "nav_menu",
      destination: "/login",
    });

    try {
      const active = await getCentralizedActiveSession();
      const currentPath = sanitizeNextPath(
        `${window.location.pathname}${window.location.search}${window.location.hash}` ||
          "/",
      );

      if (active?.authenticated && active.usuario) {
        const byApp = getDestinationByKnownApp(active.app, currentPath);
        const byRole = getDestinationByRole(active.usuario, currentPath);
        const target = byApp || byRole;

        if (target) {
          window.location.replace(target);
          return;
        }
      }
    } catch {
      // Si falla la verificación, continuar hacia login central sin frenar al usuario.
    } finally {
      setIsResolvingLogin(false);
    }

    window.location.assign("/login");
  };

  const handleStartClick = (e: React.MouseEvent) => {
    // Rybbit: signup_started
    trackSignupStarted({ cta_location: "header" });

    trackCBQNavigation({
      linkText: "Comenzar Gratis",
      linkType: "nav_menu",
      destination: "/auth",
    });

    // Si hay AuthModalProvider, abrir modal
    if (authModal) {
      e.preventDefault();
      authModal.openModal();
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft"
          : "bg-transparent",
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image
                src="/EasyOrder.png"
                alt="EasyOrder Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span
              className="font-bold text-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgb(255, 193, 7) 0%, rgb(255, 140, 0) 50%, rgb(231, 76, 60) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              EasyOrder
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 ml-12">
            {navItems.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.label)}
                  className={cn(
                    "text-sm font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-300",
                    item.label === "Descarga"
                      ? "text-[#F7A42C] after:w-full after:bg-[#F7A42C]"
                      : cn(
                          "hover:text-primary-orange after:w-0 after:bg-primary-orange hover:after:w-full",
                          isScrolled ? "text-neutral-800" : "text-neutral-800",
                        ),
                  )}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => handleLinkClick(item.label, item.href)}
                  className={cn(
                    "text-sm font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-300",
                    item.label === "Descarga"
                      ? "text-[#F7A42C] after:w-full after:bg-[#F7A42C]"
                      : cn(
                          "hover:text-primary-orange after:w-0 after:bg-primary-orange hover:after:w-full",
                          isScrolled ? "text-neutral-800" : "text-neutral-800",
                        ),
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              asChild
              className={cn(
                "border-2 border-primary-orange text-primary-orange hover:text-primary-orange hover:bg-primary-orange/5 hover:shadow-lg hover:scale-105 transition-all duration-200 group whitespace-nowrap flex-1",
                isScrolled ? "" : "",
              )}
            >
              <Link
                href="/descarga"
                onClick={() => handleLinkClick("Descargar", "/descarga")}
              >
                Descargar
              </Link>
            </Button>

            <Button
              variant="ghost"
              asChild
              className={cn(
                "border-2 border-slate-300 bg-white text-slate-800 hover:text-slate-900 hover:bg-slate-50 hover:border-primary-orange hover:shadow-lg hover:scale-105 transition-all duration-200 group whitespace-nowrap flex-1",
                isScrolled ? "" : "",
              )}
            >
              <Link href="/login" onClick={handleLoginClick}>
                {isResolvingLogin ? "Ingresando..." : "Ingresar"}
              </Link>
            </Button>

            <button
              onClick={handleStartClick}
              className="inline-flex items-center justify-center rounded-lg font-bold ring-offset-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-orange focus-visible:ring-offset-2 text-center leading-tight min-h-11 px-6 py-2 text-sm bg-gradient-primary text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md whitespace-nowrap"
            >
              Comenzar Gratis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={handleMenuToggle}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors",
              isScrolled ? "text-neutral-800" : "text-white",
            )}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden fixed inset-x-0 top-20 transition-all duration-300 transform",
            isMobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0 pointer-events-none",
          )}
        >
          <div className="bg-white shadow-xl rounded-b-2xl">
            <div className="p-6 space-y-4">
              {navItems.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.label)}
                    className={cn(
                      "block py-2 font-medium transition-colors",
                      item.label === "Descarga"
                        ? "text-[#F7A42C]"
                        : "text-neutral-800 hover:text-primary-orange",
                    )}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => handleLinkClick(item.label, item.href)}
                    className={cn(
                      "block py-2 font-medium transition-colors",
                      item.label === "Descarga"
                        ? "text-[#F7A42C]"
                        : "text-neutral-800 hover:text-primary-orange",
                    )}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <div className="pt-4 space-y-3 border-t">
                <Button
                  variant="secondary"
                  asChild
                  className="w-full whitespace-nowrap font-bold"
                >
                  <Link
                    href="/descarga"
                    onClick={() => handleLinkClick("Descargar", "/descarga")}
                  >
                    Descargar
                  </Link>
                </Button>

                <Button
                  variant="ghost"
                  asChild
                  className="w-full whitespace-nowrap font-semibold border border-slate-300"
                >
                  <Link href="/login" onClick={handleLoginClick}>
                    {isResolvingLogin ? "Ingresando..." : "Iniciar Sesión"}
                  </Link>
                </Button>

                <button
                  onClick={handleStartClick}
                  className="inline-flex items-center justify-center rounded-lg font-bold ring-offset-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-orange focus-visible:ring-offset-2 text-center leading-tight min-h-12 px-5 sm:px-8 py-2.5 text-sm sm:text-base bg-gradient-primary text-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md w-full whitespace-nowrap"
                >
                  Comenzar Gratis
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
