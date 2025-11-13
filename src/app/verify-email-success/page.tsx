
import { Suspense } from "react";
import VerifyEmailSuccess from "@/components/verify/verify-email-success";

export const dynamic = "force-dynamic";

export default function VerifyEmailSuccessPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <VerifyEmailSuccess />
    </Suspense>
  );
}
