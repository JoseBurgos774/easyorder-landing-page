
import { Suspense } from "react";
import VerifyEmailForm from "@/components/verify/verify-email-form";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Cargando verificación...</div>}>
      <VerifyEmailForm />
    </Suspense>
  );
}
