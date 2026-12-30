import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TokenCardLoading, VerifyEmailFromParams } from "@/components/site/auth/token-cards";

export const metadata = {
  title: "Verify Your Email — WakeelConnect",
  description: "Confirm the email address on your WakeelConnect account.",
  // The URL carries a one-time token: don't send it to other sites in the Referer header.
  referrer: "no-referrer" as const,
  robots: { index: false },
};

// Target of the backend's signup verification email (/verify-email?token=…).
export default function VerifyEmailPage() {
  return (
    <>
      <SiteHeader active="none" />
      <main className="bg-linear-to-b from-white via-band to-white px-5 py-12 lg:py-16">
        <Suspense fallback={<TokenCardLoading title="Verify Your Email" />}>
          <VerifyEmailFromParams />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
