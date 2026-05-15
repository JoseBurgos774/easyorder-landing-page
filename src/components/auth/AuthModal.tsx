"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import AuthLogin from "./AuthLogin";
import { trackAdsConversion } from "@/lib/gtag";

interface WhatsAppOTPResponse {
  magic_token?: string;
  expira_en_segundos?: number;
}

const ADMIN_URL =
  process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.easyorder.mx";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWhatsAppSubmit?: (
    phone: string,
  ) => Promise<WhatsAppOTPResponse | void> | void;
  onWhatsAppVerify?: (phone: string, code: string) => void;
  onMagicLinkSuccess?: (claimToken: string) => void;
  onEmailSubmit?: (email: string) => void;
  onGoogleClick?: () => void;
  onFacebookClick?: () => void;
  isGoogleLoading?: boolean;
  isFacebookLoading?: boolean;
  isEmailLoading?: boolean;
  isWhatsAppLoading?: boolean;
  errorMessage?: string | null;
  successMessage?: string | null;
  pendingVerificationEmail?: string | null;
  resendCooldown?: number;
  isResendLoading?: boolean;
  onResendClick?: () => void;
  otpStep?: "phone" | "code";
  otpExpireSeconds?: number;
  onRequestNewCode?: () => void;
  onBackToPhone?: () => void;
  apiUrl?: string;
}

export default function AuthModal({
  isOpen,
  onClose,
  onWhatsAppSubmit,
  onWhatsAppVerify,
  onMagicLinkSuccess,
  onEmailSubmit,
  onGoogleClick,
  onFacebookClick,
  isGoogleLoading = false,
  isFacebookLoading = false,
  isEmailLoading = false,
  isWhatsAppLoading = false,
  errorMessage,
  successMessage,
  pendingVerificationEmail,
  resendCooldown = 0,
  isResendLoading = false,
  onResendClick,
  otpStep = "phone",
  otpExpireSeconds = 300,
  onRequestNewCode,
  onBackToPhone,
  apiUrl,
}: AuthModalProps) {
  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleWhatsAppSubmit = async (phone: string) => {
    trackAdsConversion();
    if (onWhatsAppSubmit) {
      return await onWhatsAppSubmit(phone);
    } else {
      // Default: redirigir a admin
      window.location.href = `${ADMIN_URL}/auth/whatsapp?phone=${encodeURIComponent(phone)}`;
    }
  };

  const handleGoogleClick = () => {
    trackAdsConversion();
    if (onGoogleClick) {
      onGoogleClick();
    } else {
      window.location.href = `${ADMIN_URL}/auth/google`;
    }
  };

  const handleFacebookClick = () => {
    trackAdsConversion();
    if (onFacebookClick) {
      onFacebookClick();
    } else {
      window.location.href = `${ADMIN_URL}/auth/facebook`;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 transition-colors z-10"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5 text-neutral-500" />
              </button>

              {/* Content */}
              <div className="py-8">
                <AuthLogin
                  onWhatsAppSubmit={handleWhatsAppSubmit}
                  onWhatsAppVerify={onWhatsAppVerify}
                  onMagicLinkSuccess={onMagicLinkSuccess}
                  onEmailSubmit={onEmailSubmit}
                  onGoogleClick={handleGoogleClick}
                  onFacebookClick={handleFacebookClick}
                  isGoogleLoading={isGoogleLoading}
                  isFacebookLoading={isFacebookLoading}
                  isEmailLoading={isEmailLoading}
                  isWhatsAppLoading={isWhatsAppLoading}
                  errorMessage={errorMessage}
                  successMessage={successMessage}
                  pendingVerificationEmail={pendingVerificationEmail}
                  resendCooldown={resendCooldown}
                  isResendLoading={isResendLoading}
                  onResendClick={onResendClick}
                  otpStep={otpStep}
                  otpExpireSeconds={otpExpireSeconds}
                  onRequestNewCode={onRequestNewCode}
                  onBackToPhone={onBackToPhone}
                  apiUrl={apiUrl}
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
