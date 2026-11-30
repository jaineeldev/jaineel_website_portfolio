import type { Metadata } from "next";
import AfterRedPage from "./AfterRedPage";

export const metadata: Metadata = {
  title: "AfterRed",
  description:
    "Your CI failed. Was it your change, or the flaky test again? A free, open-source desktop app for GitHub Actions that will tell you: like Sentry, but for CI failures. In planning.",
  alternates: { canonical: "/afterred" },
};

export default function Page() {
  return <AfterRedPage />;
}
