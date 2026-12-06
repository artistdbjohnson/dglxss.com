import type { Metadata } from "next";
import { SaasPage } from "@/components/saas-page";

export const metadata: Metadata = {
  title: "SaaS — built by dglxss",
  description: "Software products from the studio.",
};

export default function Page() {
  return <SaasPage />;
}
