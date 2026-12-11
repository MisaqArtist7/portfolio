import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = {
  title: "Contact & Office — Misaq Babakhani",
  description:
    "Get in touch with Misaq Babakhani via direct phone, Telegram, LinkedIn, email, or visit the office.",
};

export default function ContactPage() {
  return <ContactView />;
}
