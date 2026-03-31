import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RentTrack GH | Landlord Platform",
  description: "Manage your properties and tenants with ease in Ghana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="h-full bg-background text-foreground">
        <div className="flex h-full overflow-hidden">
          {/* Sidebar - Desktop Only */}
          <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:border-r lg:bg-card">
            <div className="flex flex-col flex-1 min-h-0">
              <div className="flex items-center h-16 px-6 border-b">
                <span className="text-xl font-bold text-brand tracking-tight">RentTrack GH</span>
              </div>
              <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                <SidebarLink href="/" label="Dashboard" />
                <SidebarLink href="/properties" label="Properties" />
                <SidebarLink href="/tenants" label="Tenants" />
                <SidebarLink href="/payments" label="Payments" />
                <SidebarLink href="/documents" label="Documents" />
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex flex-col flex-1 lg:pl-64">
            {/* Top Navigation */}
            <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b bg-card/80 backdrop-blur-sm sm:px-6 lg:px-8">
              <div className="flex items-center lg:hidden">
                <span className="text-lg font-bold text-brand">RentTrack GH</span>
              </div>
              
              <div className="hidden lg:block">
                {/* Search or Breadcrumbs can go here */}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end mr-2">
                  <span className="text-sm font-medium">Kwame Mensah</span>
                  <span className="text-xs text-muted-foreground">Landlord</span>
                </div>
                <div className="w-10 h-10 overflow-hidden border rounded-full bg-brand/10">
                  <div className="flex items-center justify-center h-full text-brand font-bold">
                    KM
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </div>

        {/* Mobile Bottom Nav */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-card border-t flex justify-around items-center h-16 px-2 z-20">
          <MobileLink href="/" label="Dash" />
          <MobileLink href="/properties" label="Props" />
          <MobileLink href="/tenants" label="Tenants" />
          <MobileLink href="/payments" label="Pay" />
        </nav>
      </body>
    </html>
  );
}

function SidebarLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center px-4 py-2 text-sm font-medium transition-colors rounded-md hover:bg-brand/10 hover:text-brand"
    >
      {label}
    </Link>
  );
}

function MobileLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center justify-center flex-1 h-full text-[10px] font-medium transition-colors hover:text-brand"
    >
      <span>{label}</span>
    </Link>
  );
}
