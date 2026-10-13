import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import { clerkAppearance } from "@/lib/clerk-appearance";
import Image from "next/image";
import AppLoader from "@/components/AppLoader";
import { GoogleAnalytics } from "@next/third-parties/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata = {
  title: {
    default: "Cooksy – AI-Powered Recipe & Pantry Platform",
    template: "%s | Cooksy",
  },
  description:
    "Turn your leftovers into masterpieces with AI-powered recipes. Scan your pantry, get personalized recipe recommendations, and cook smarter with Cooksy.",
  keywords: [
    "AI recipes",
    "recipe generator",
    "pantry app",
    "meal planning",
    "cooking assistant",
  ],
  openGraph: {
    title: "Cooksy – AI-Powered Recipe & Pantry Platform",
    description:
      "Turn your leftovers into masterpieces with AI-powered recipes.",
    siteName: "Cooksy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cooksy – AI-Powered Recipe & Pantry Platform",
    description:
      "Turn your leftovers into masterpieces with AI-powered recipes.",
  },
  verification: {
    google: "ppTxe13j-TkpE7PyrXlGcmAko__8s-kRxVpBIktNcs4",
  },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html lang="en" suppressHydrationWarning>
        <body className={dmSans.className} suppressHydrationWarning>
          <AppLoader>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster
              richColors
              position="bottom-right"
              toastOptions={{
                style: {
                  fontFamily: "'DM Sans', system-ui, sans-serif",
                  fontSize: "0.875rem",
                  borderRadius: "0.625rem",
                  border: "1px solid #e7e5e4",
                },
              }}
            />

            {/* Footer */}
            <footer className="py-6 md:py-6 px-4 border-t border-stone-200 bg-stone-50">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-3">
                  <Image
                    src="/logo1.png"
                    alt="Cooksy Logo"
                    width={48}
                    height={48}
                    className="w-10 h-10 md:w-12 md:h-12 object-contain"
                  />
                  <span
                    className="font-bold text-xl text-stone-900 italic tracking-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Cooksy
                  </span>
                </div>
                <p className="text-mdtracking-wide">
                  <span className="text-stone-500">Designed by </span>
                  <span className="font-semibold text-orange-600">
                    Prathamesh Katre
                  </span>
                </p>
              </div>
            </footer>
          </AppLoader>
          <GoogleAnalytics gaId="G-LBNJS483Y2" />
        </body>
      </html>
    </ClerkProvider>
  );
}
