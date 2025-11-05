"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Verificar si ya está instalada la PWA
    const checkIfInstalled = () => {
      // Detectar si se está ejecutando como PWA standalone
      if (window.matchMedia("(display-mode: standalone)").matches) {
        setIsInstalled(true);
        return true;
      }
      // Detectar en iOS
      if ((window.navigator as any).standalone === true) {
        setIsInstalled(true);
        return true;
      }
      return false;
    };

    // Si ya está instalada, no mostrar el prompt
    if (checkIfInstalled()) {
      return;
    }

    // Capturar el evento beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevenir el mini-infobar automático del navegador
      e.preventDefault();

      const promptEvent = e as BeforeInstallPromptEvent;
      console.log("PWA: beforeinstallprompt event captured");

      // Guardar el evento para usarlo después
      setDeferredPrompt(promptEvent);
      setIsInstallable(true);
    };

    // Detectar cuando la app se instaló
    const handleAppInstalled = () => {
      console.log("PWA: App installed successfully");
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);

      // Track en analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "pwa_installed", {
          event_category: "PWA",
          event_label: "App Installed",
        });
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  /**
   * Mostrar el prompt de instalación
   */
  const promptInstall = async () => {
    if (!deferredPrompt) {
      console.warn("PWA: No deferred prompt available");
      return false;
    }

    try {
      // Mostrar el prompt
      await deferredPrompt.prompt();

      // Esperar la respuesta del usuario
      const { outcome } = await deferredPrompt.userChoice;

      console.log(`PWA: User response: ${outcome}`);

      // Track en analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "pwa_install_prompt", {
          event_category: "PWA",
          event_label: outcome === "accepted" ? "Accepted" : "Dismissed",
        });
      }

      // Limpiar el prompt usado
      setDeferredPrompt(null);
      setIsInstallable(false);

      return outcome === "accepted";
    } catch (error) {
      console.error("PWA: Error showing install prompt:", error);
      return false;
    }
  };

  /**
   * Ocultar el banner (el usuario lo rechazó manualmente)
   */
  const dismissPrompt = () => {
    setIsInstallable(false);

    // Guardar en localStorage para no molestarlo por un tiempo
    if (typeof window !== "undefined") {
      localStorage.setItem("pwa_dismissed", Date.now().toString());
    }

    // Track en analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "pwa_banner_dismissed", {
        event_category: "PWA",
        event_label: "User Dismissed Banner",
      });
    }
  };

  /**
   * Verificar si el usuario ya rechazó el banner recientemente
   */
  const shouldShowBanner = () => {
    if (typeof window === "undefined") return false;

    const dismissed = localStorage.getItem("pwa_dismissed");
    if (!dismissed) return true;

    // Mostrar de nuevo después de 7 días
    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    const dismissedTime = parseInt(dismissed);
    return Date.now() - dismissedTime > sevenDays;
  };

  return {
    isInstallable: isInstallable && shouldShowBanner(),
    isInstalled,
    promptInstall,
    dismissPrompt,
  };
}
