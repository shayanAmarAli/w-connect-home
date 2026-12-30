import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ResetPasswordFromParams, TokenCardLoading } from "@/components/site/auth/token-cards";

export const metadata = {
  title: "Set a New Password — WakeelConnect",
  description: "Choose a new password for your WakeelConnect account.",
  // The URL carries a one-time token: don't send it to other sites in the Referer header.
  referrer: "no-referrer" as const,
  robots: { index: false },
};

// Target of the backend's password-reset email (/reset-password?token=…).
export default function ResetPasswordPage() {
  return (
    <>
      <SiteHeader active="none" />
      <main className="bg-linear-to-b from-white via-band to-white px-5 py-12 lg:py-16">
        <Suspense fallback={<TokenCardLoading title="Set a New Password" />}>
          <ResetPasswordFromParams />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
