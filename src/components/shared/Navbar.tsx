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
                alt="easyorder Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span
              className="text-2xl font-chillax-semibold"
              style={{
                background:
                  "linear-gradient(to bottom, rgb(255, 193, 7) 0%, rgb(255, 140, 0) 50%, rgb(231, 76, 60) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                fontFamily: "'chilllax-Semibold', sans-serif",
              }}
            >
              easy order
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
                    "text-sm font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-300 min-h-[44px] inline-flex items-center",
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
                    "text-sm font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-300 min-h-[44px] inline-flex items-center",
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
            <Link
              href="/descarga"
              onClick={() => handleLinkClick("Descargar", "/descarga")}
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-semibold text-primary-orange bg-orange-50/50 border border-primary-orange/30 rounded-full hover:bg-primary-orange hover:text-white hover:border-primary-orange hover:shadow-md transition-all duration-300"
            >
              Descargar
            </Link>

            <Link
              href="/login"
              onClick={handleLoginClick}
              className="inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-semibold text-black-700 bg-white border border-neutral-200 shadow-sm rounded-full hover:text-primary-orange hover:border-primary-orange/30 hover:bg-orange-50/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              {isResolvingLogin ? "Ingresando..." : "Ingresar"}
            </Link>

            <a
              href="/auth"
              onClick={handleStartClick}
              className="inline-flex items-center justify-center min-h-[44px] px-6 text-sm font-bold text-white bg-gradient-primary rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              Comenzar Gratis
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={handleMenuToggle}
            className={cn(
              "lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg transition-colors text-orange-500",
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
                      "block min-h-[44px] flex items-center font-medium transition-colors",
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
                      "block min-h-[44px] flex items-center font-medium transition-colors",
                      item.label === "Descarga"
                        ? "text-[#F7A42C]"
                        : "text-neutral-800 hover:text-primary-orange",
                    )}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <div className="pt-4 space-y-3 border-t border-neutral-100">
                <Link
                  href="/descarga"
                  onClick={() => handleLinkClick("Descargar", "/descarga")}
                  className="w-full inline-flex items-center justify-center h-12 px-6 text-base font-semibold text-primary-orange bg-orange-50/50 border border-primary-orange/30 rounded-xl active:bg-orange-100 transition-colors"
                >
                  Descargar
                </Link>

                <Link
                  href="/login"
                  onClick={handleLoginClick}
                  className="w-full inline-flex items-center justify-center h-12 px-6 text-base font-bold text-neutral-700 bg-white border border-neutral-200 shadow-sm rounded-xl hover:text-primary-orange hover:border-primary-orange/30 hover:bg-orange-50/50 transition-all duration-300"
                >
                  {isResolvingLogin ? "Ingresando..." : "Iniciar Sesión"}
                </Link>

                <a
                  href="/auth"
                  onClick={handleStartClick}
                  className="w-full inline-flex items-center justify-center h-12 px-6 text-base font-bold text-white bg-gradient-primary rounded-xl shadow-md active:shadow-inner transition-all"
                >
                  Comenzar Gratis
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
