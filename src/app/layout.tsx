import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcus Elam Corporation (MEC)",
  description: "Official website of Marcus Elam Corporation - A modern tech company that produces smartphones, computers, aircraft, trains, and operates airlines and railways.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
