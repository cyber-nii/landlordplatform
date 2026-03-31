"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [propertyData, setPropertyData] = useState({
    name: "",
    address: "",
    city: "",
  });
  const router = useRouter();

  const handleNextStep = () => {
    setStep((prev) => prev + 1);
  };

  const handleFinish = async () => {
    setIsLoading(true);
    // TODO: replace setTimeout with real Supabase action to save property
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPropertyData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {[1, 2, 3].map((s) => (
        <div key={s} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
              step >= s
                ? "bg-brand text-brand-foreground"
                : "bg-foreground/10 text-foreground/40"
            }`}
          >
            {s}
          </div>
          {s < 3 && (
            <div
              className={`w-12 h-0.5 ml-4 transition-colors ${
                step > s ? "bg-brand" : "bg-foreground/10"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-lg p-8 bg-card rounded-2xl border border-border shadow-sm">
        <StepIndicator />

        {step === 1 && (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Welcome to RentTrack GH
              </h1>
              <p className="text-foreground/60">
                The most efficient way to manage your property portfolio in Ghana.
                Track payments, manage tenants, and automate your rental business.
              </p>
            </div>
            <div className="py-4">
              <div className="aspect-video bg-foreground/5 rounded-xl flex items-center justify-center text-foreground/20 italic">
                [Illustration: Welcome to RentTrack]
              </div>
            </div>
            <button
              onClick={handleNextStep}
              className="w-full h-10 px-4 py-2 bg-brand text-brand-foreground rounded-lg font-medium hover:bg-brand/90 transition-colors"
            >
              Get Started
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Add your first property
              </h2>
              <p className="text-foreground/60">
                Let's get started by setting up your first rental property.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleNextStep();
              }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Property Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Osu Apartments"
                  className="flex h-10 w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  value={propertyData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="address" className="text-sm font-medium">
                  Address
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  placeholder="e.g. 12 Ring Road Central"
                  className="flex h-10 w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  value={propertyData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="city" className="text-sm font-medium">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  placeholder="e.g. Accra"
                  className="flex h-10 w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  value={propertyData.city}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="w-full h-10 px-4 py-2 bg-brand text-brand-foreground rounded-lg font-medium hover:bg-brand/90 transition-colors mt-6"
              >
                Continue
              </button>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                You're ready!
              </h2>
              <p className="text-foreground/60">
                Everything is set up. Here's a summary of your first property:
              </p>
            </div>

            <div className="p-4 bg-foreground/5 rounded-xl text-left space-y-2">
              <p className="text-sm">
                <span className="font-semibold text-foreground/60 uppercase text-[10px] tracking-wider block">
                  Property Name
                </span>
                {propertyData.name}
              </p>
              <p className="text-sm">
                <span className="font-semibold text-foreground/60 uppercase text-[10px] tracking-wider block">
                  Location
                </span>
                {propertyData.address}, {propertyData.city}
              </p>
            </div>

            <button
              onClick={handleFinish}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 h-10 px-4 py-2 bg-brand text-brand-foreground rounded-lg font-medium hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 transition-colors mt-6"
            >
              {isLoading ? <LoadingSpinner /> : "Go to Dashboard"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
