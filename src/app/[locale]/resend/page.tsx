import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import ResendVerificationPage from "@/components/verify/resend-verification-page";

export const dynamic = "force-dynamic";
// No necesitas revalidate aquí, pero si quisieras podrías:
// export const revalidate = 0;

export default async function ResendPage() {
  const t = await getTranslations("authCommon");
  return (
    <Suspense fallback={<div>{t("loadingResend")}</div>}>
      <ResendVerificationPage />
    </Suspense>
  );
}
