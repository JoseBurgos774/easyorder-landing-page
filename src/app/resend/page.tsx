import { Suspense } from "react";
import ResendVerificationPage from "@/components/verify/resend-verification-page";

export const dynamic = "force-dynamic";
// No necesitas revalidate aquí, pero si quisieras podrías:
// export const revalidate = 0;

export default function ResendPage() {
  return (
    <Suspense fallback={<div>Cargando reenvío...</div>}>
      <ResendVerificationPage />
    </Suspense>
  );
}
