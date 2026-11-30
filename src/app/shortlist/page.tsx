import type { Metadata } from "next";
import { ShortlistClient } from "@/components/ShortlistClient";

export const metadata: Metadata = { title: "Shortlist" };

export default function ShortlistPage() {
  return <ShortlistClient />;
}
