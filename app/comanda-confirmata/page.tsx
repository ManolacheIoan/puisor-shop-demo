import type { Metadata } from "next";
import { Confirmation } from "@/components/Checkout";
export const metadata: Metadata = { title: "Comandă confirmată", description: "Confirmarea comenzii demo.", robots: { index: false } };
export default function Page() { return <div className="wrap py-10"><Confirmation /></div>; }
