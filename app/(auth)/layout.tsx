import { Building2 } from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col items-center justify-center p-6">
      {/* Brand mark */}
      <div className="mb-10 flex flex-col items-center gap-3">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center ambient-shadow">
          <Building2 className="text-on-primary" size={22} strokeWidth={1.5} />
        </div>
        <div className="text-center">
          <h1 className="text-headline-sm text-primary tracking-tight leading-none">RentTrack GH</h1>
          <p className="text-label-sm text-on-surface/40 mt-1">Property Management</p>
        </div>
      </div>

      {children}
    </div>
  );
}
