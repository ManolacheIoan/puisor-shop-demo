import type { Metadata } from "next";
import { Confirmation } from "@/components/Checkout";
export const metadata: Metadata = { title: "Rezervare trimisă", description: "Confirmarea rezervării demo.", robots: { index: false } };
export default function Page() { return <div className="wrap py-10"><Confirmation /></div>; }
