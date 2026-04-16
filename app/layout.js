import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { dark } from "@clerk/themes";

export const metadata = {
  title: "AI Career Coach",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/logo.png" sizes="any" />
        </head>

        <body
          className="w-full min-h-screen"
          style={{
            fontFamily:
              "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="w-full min-h-screen flex flex-col">

              <Header />

              {/* MAIN CONTENT */}
              <main className="flex-grow w-full">
                {children}
              </main>

              <Toaster richColors />

              {/* FOOTER */}
              <footer className="bg-muted/50 py-12 w-full">
                <div className="w-full px-4 text-center text-gray-200">
                  
                </div>
              </footer>

            </div>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}