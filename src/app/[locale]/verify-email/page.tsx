
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import VerifyEmailForm from "@/components/verify/verify-email-form";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function VerifyEmailPage() {
  const t = await getTranslations("authCommon");
  return (
    <Suspense fallback={<div>{t("loadingVerification")}</div>}>
      <VerifyEmailForm />
    </Suspense>
  );
}
