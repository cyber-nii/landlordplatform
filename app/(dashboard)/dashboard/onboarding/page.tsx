"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2 } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

const STEPS = ["Welcome", "First Property", "Confirm"];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [propertyData, setPropertyData] = useState({
    name: "",
    address: "",
    city: "",
  });
  const router = useRouter();

  const handleNextStep = () => setStep((prev) => prev + 1);

  const handleFinish = async () => {
    setIsLoading(true);
    // TODO: replace with real Supabase action to save property
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPropertyData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const inputClass =
    "flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-surface-container-low">
      <div className="w-full max-w-xl bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">

        {/* Card header — tonal, no border */}
        <div className="px-12 pt-10 pb-8 bg-surface-container-low">
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-0 mb-2">
            {STEPS.map((label, i) => {
              const s = i + 1;
              const isActive = step >= s;
              const isConnector = i < STEPS.length - 1;
              return (
                <div key={s} className="flex items-center">
                  {/* Step node */}
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container-highest text-on-surface/30"
                      }`}
                    >
                      {s}
                    </div>
                    <span
                      className={`text-label-sm transition-colors ${
                        isActive ? "text-primary" : "text-on-surface/30"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                  {/* Connector bar — structural fill, not a line separator */}
                  {isConnector && (
                    <div
                      className={`w-16 h-0.5 mx-2 mb-5 rounded-full transition-colors ${
                        step > s ? "bg-primary" : "bg-surface-container-highest"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Card body */}
        <div className="px-12 py-10">

          {/* Step 1 — Welcome */}
          {step === 1 && (
            <div className="space-y-10 text-center">
              <div className="space-y-4">
                <h1
                  className="text-display-lg text-primary"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Welcome
                </h1>
                <p className="text-base text-on-surface/50 font-medium leading-relaxed max-w-sm mx-auto">
                  The most efficient way to manage your property portfolio in Ghana. Track payments,
                  manage tenants, and automate your rental business.
                </p>
              </div>

              {/* Placeholder illustration — tonal surface, no border */}
              <div className="aspect-video bg-surface-container-low rounded-2xl flex flex-col items-center justify-center gap-3 text-on-surface/20">
                <Building2 size={48} strokeWidth={1} />
                <span className="text-label-sm">Institutional Anchor</span>
              </div>

              <button
                onClick={handleNextStep}
                className="w-full h-12 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors"
              >
                Get Started
              </button>
            </div>
          )}

          {/* Step 2 — Add first property */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-headline-sm text-on-surface">Add your first property</h2>
                <p className="text-sm text-on-surface/50 font-medium">
                  Let&apos;s get started by setting up your first rental property.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleNextStep();
                }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <label htmlFor="name" className="text-label-sm text-on-surface/60">
                    Property Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="e.g. Osu Apartments"
                    className={inputClass}
                    value={propertyData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="address" className="text-label-sm text-on-surface/60">
                    Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    required
                    placeholder="e.g. 12 Ring Road Central"
                    className={inputClass}
                    value={propertyData.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="city" className="text-label-sm text-on-surface/60">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    required
                    placeholder="e.g. Accra"
                    className={inputClass}
                    value={propertyData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full h-12 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3 — Confirm */}
          {step === 3 && (
            <div className="space-y-10 text-center">
              <div className="space-y-3">
                <h2
                  className="text-display-lg text-primary"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Ready
                </h2>
                <p className="text-base text-on-surface/50 font-medium">
                  Everything is set up. Here&apos;s a summary of your first property:
                </p>
              </div>

              {/* Summary card — tonal surface, no border */}
              <div className="p-8 bg-surface-container-low rounded-2xl text-left space-y-6">
                <div className="space-y-1">
                  <span className="text-label-sm text-on-surface/40">Property Name</span>
                  <p className="text-lg font-bold text-on-surface" style={{ fontFamily: "var(--font-display)" }}>
                    {propertyData.name}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-label-sm text-on-surface/40">Location</span>
                  <p className="text-base font-bold text-on-surface">
                    {propertyData.address}, {propertyData.city}
                  </p>
                </div>
              </div>

              <button
                onClick={handleFinish}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 h-12 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isLoading ? <LoadingSpinner /> : "Go to Dashboard"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
