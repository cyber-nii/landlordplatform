"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  DoorOpen,
  CheckCircle2,
  AlertCircle,
  Filter,
  Plus,
  ShieldCheck,
  MoreVertical,
  Edit2,
  UserPlus,
  Calculator,
} from "lucide-react";
import Modal from "@/components/Modal";

const TABS = ["All Units", "Occupied", "Vacant"] as const;

export default function PropertiesPage() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("All Units");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rentInput, setRentInput] = useState<number>(2500);

  const units = [
    {
      id: "u1",
      code: "B2",
      name: "2-Bedroom Apt, Block B",
      property: "Labone Heights Estate",
      rent: 3500,
      maxAdvance: 21000,
      status: "OCCUPIED",
      compliance: "verified",
    },
    {
      id: "u2",
      code: "A4",
      name: "Studio Penthouse",
      property: "East Legon Plaza",
      rent: 5200,
      maxAdvance: 31200,
      status: "VACANT",
      compliance: "alert",
      subNote: "Exceeds 2026 Legal Limit",
    },
    {
      id: "u3",
      code: "C1",
      name: "1-Bedroom Executive",
      property: "Labone Heights Estate",
      rent: 1800,
      maxAdvance: 10800,
      status: "OCCUPIED",
      compliance: "verified",
    },
  ];

  const filtered = units.filter((u) => {
    if (activeTab === "Occupied") return u.status === "OCCUPIED";
    if (activeTab === "Vacant") return u.status === "VACANT";
    return true;
  });

  return (
    <div className="space-y-16 pb-16">

      {/* ── Portfolio Stats ──────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <PortfolioStat title="Total Properties" value="12" icon={Building2} />
        <PortfolioStat title="Total Units" value="48" icon={DoorOpen} />
        <PortfolioStat title="Occupied Units" value="42" icon={CheckCircle2} />
        <PortfolioStat title="Vacant Units" value="06" icon={AlertCircle} isUrgent />
      </div>

      {/* ── Controls & Tabs ──────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        {/* Tab strip — tonal container, no border */}
        <div className="flex bg-surface-container-low p-1.5 rounded-xl w-fit">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 text-label-sm rounded-lg transition-all ${
                activeTab === tab
                  ? "bg-surface-container-lowest text-primary ambient-shadow"
                  : "text-on-surface/40 hover:text-on-surface"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="h-12 px-6 bg-surface-container-lowest text-primary text-label-sm rounded-md ambient-shadow flex items-center gap-3 hover:bg-surface-container-low transition-colors">
            <Filter size={18} /> Filter
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-12 px-6 bg-primary text-on-primary text-label-sm rounded-md flex items-center gap-3 hover:bg-primary/90 transition-colors"
          >
            <Plus size={18} strokeWidth={2.5} /> Add New Property
          </button>
        </div>
      </div>

      {/* ── Unit Inventory Table ─────────────────────────────── */}
      <section className="space-y-6">
        <h3 className="text-headline-sm text-on-surface">Unit Inventory</h3>
        <div className="bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low">
              <tr>
                <th className="px-10 py-5 text-label-sm text-on-surface/40">Unit Details</th>
                <th className="px-10 py-5 text-label-sm text-on-surface/40">Monthly Rent</th>
                <th className="px-10 py-5 text-label-sm text-on-surface/40">Max Advance</th>
                <th className="px-10 py-5 text-label-sm text-on-surface/40">Status</th>
                <th className="px-10 py-5 text-label-sm text-on-surface/40 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr
                  key={u.id}
                  className="bg-surface-container-lowest hover:bg-surface-container-low transition-colors group"
                >
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-surface-container-high rounded-xl flex items-center justify-center text-sm font-black text-primary group-hover:bg-surface-container-lowest transition-colors shrink-0">
                        {u.code}
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-title-sm text-on-surface">{u.name}</p>
                        <p className="text-xs font-bold text-on-surface/30 uppercase tracking-widest">
                          {u.property}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-0.5">
                      <p className="text-title-sm text-on-surface">GH₵ {u.rent.toLocaleString()}</p>
                      {u.compliance === "alert" && (
                        <p className="text-label-sm text-error">Pending Update</p>
                      )}
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <p
                          className={`text-title-sm ${
                            u.compliance === "alert" ? "text-error" : "text-on-surface"
                          }`}
                        >
                          GH₵ {u.maxAdvance.toLocaleString()}
                        </p>
                        {u.compliance === "alert" ? (
                          <AlertCircle size={15} className="text-error" />
                        ) : (
                          <CheckCircle2 size={15} className="text-secondary" />
                        )}
                      </div>
                      <p
                        className={`text-label-sm ${
                          u.compliance === "alert" ? "text-error" : "text-on-surface/30"
                        }`}
                      >
                        {u.compliance === "alert" ? u.subNote : "6-month limit"}
                      </p>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <StatusChip status={u.status} />
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-3">
                      {u.status === "VACANT" ? (
                        <button className="flex items-center gap-2 h-9 px-5 bg-secondary-container text-on-secondary-container rounded-md text-label-sm hover:opacity-90 transition-opacity">
                          <UserPlus size={15} /> Invite
                        </button>
                      ) : (
                        <button className="p-2.5 rounded-md hover:bg-surface-container-high text-on-surface/40 hover:text-on-surface transition-colors">
                          <Edit2 size={17} />
                        </button>
                      )}
                      <button className="p-2.5 rounded-md hover:bg-surface-container-high text-on-surface/40 hover:text-on-surface transition-colors">
                        <MoreVertical size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 6-Month Advance Rule + Calculator ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Banner */}
        <div className="lg:col-span-2 bg-signature-gradient p-16 rounded-2xl text-on-primary space-y-10 ambient-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="flex items-center gap-3 h-10 px-6 w-fit bg-white/10 rounded-full backdrop-blur-xl">
            <ShieldCheck size={20} />
            <span className="text-label-sm text-on-primary">Legal Guardrail</span>
          </div>
          <div className="space-y-6 max-w-2xl">
            <h2
              className="text-display-lg leading-tight text-on-primary"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The 6-Month Rule
            </h2>
            <p className="text-base text-on-primary/70 font-medium leading-relaxed">
              Under the 2026 Housing Reform Taskforce, landlords are prohibited from demanding
              more than 6 months of rent in advance for residential units.
            </p>
          </div>
        </div>

        {/* Quick Calculator */}
        <div className="bg-surface-container-lowest p-10 rounded-2xl ambient-shadow flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-on-surface/40">
              <Calculator size={20} />
              <span className="text-label-sm">Quick Calculator</span>
            </div>
            <div className="space-y-2">
              <label className="text-label-sm text-on-surface/40">Monthly Rent (GHS)</label>
              <div className="relative group">
                <input
                  type="number"
                  value={rentInput}
                  onChange={(e) => setRentInput(Number(e.target.value))}
                  className="w-full h-14 pl-12 pr-5 bg-surface-container-high rounded-md border-none text-xl font-black text-on-surface transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
                />
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg font-black text-on-surface/20 group-focus-within:text-primary transition-colors">
                  ₵
                </span>
              </div>
            </div>
          </div>

          {/* Result — tonal surface shift, no border-t */}
          <div className="bg-surface-container-low rounded-xl p-6 space-y-1">
            <span className="text-label-sm text-on-surface/40">Max Legal Advance</span>
            <p
              className="text-display-lg text-primary leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ₵ {(rentInput * 6).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Footer — tonal surface, no border-t */}
      <div className="bg-surface-container-low rounded-xl px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6 text-label-sm text-on-surface/30">
        <p>© 2026 RentTrack GH. Built for Compliance.</p>
        <div className="flex gap-10">
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
          <Link href="#" className="hover:text-primary transition-colors">Guidelines</Link>
        </div>
      </div>

      {/* Add Property Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Property">
        <form
          className="space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            setIsModalOpen(false);
          }}
        >
          <div className="space-y-2">
            <label className="text-label-sm text-on-surface/50">Property Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Labone Heights"
              className="flex h-14 w-full rounded-md bg-surface-container-high border-none px-5 text-base font-bold text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
            />
          </div>
          <button
            type="submit"
            className="w-full h-14 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors"
          >
            Save Asset
          </button>
        </form>
      </Modal>
    </div>
  );
}

function PortfolioStat({
  title,
  value,
  icon: Icon,
  isUrgent,
}: {
  title: string;
  value: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  isUrgent?: boolean;
}) {
  return (
    <div className="bg-surface-container-lowest p-10 rounded-2xl ambient-shadow space-y-8 relative overflow-hidden group">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
          isUrgent
            ? "bg-error-container text-on-error-container"
            : "bg-surface-container-high text-primary"
        }`}
      >
        <Icon size={26} strokeWidth={1.5} />
      </div>
      <div className="space-y-1">
        <p
          className="text-display-lg text-on-surface tracking-tighter leading-none"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {value}
        </p>
        <p className="text-label-sm text-on-surface/40">{title}</p>
      </div>
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const isVacant = status === "VACANT";
  const styles = isVacant
    ? "bg-error-container text-on-error-container"
    : "bg-secondary-container text-on-secondary-container";

  return (
    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-label-sm ${styles}`}>
      {status}
    </span>
  );
}
