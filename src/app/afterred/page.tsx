import type { Metadata } from "next";
import AfterRedPage from "./AfterRedPage";

export const metadata: Metadata = {
  title: "AfterRed",
  description:
    "A free, open-source desktop app for GitHub Actions. When a run fails, it compares it with the last run that passed, shows what changed, and tells you whether you've seen that failure before. In planning.",
  alternates: { canonical: "/afterred" },
};

export default function Page() {
  return <AfterRedPage />;
}
