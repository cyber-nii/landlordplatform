"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  Plus,
  MapPin,
  ChevronLeft,
  MoreVertical,
  Eye,
  ShieldCheck,
  Calculator,
  UserPlus,
} from "lucide-react";
import { MOCK_PROPERTIES, MOCK_UNITS } from "@/lib/mock-data";
import Modal from "@/components/Modal";

const TABS = ["All Units", "Occupied", "Vacant"] as const;

export default function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const property = MOCK_PROPERTIES.find((p) => p.id === id);
  const units = MOCK_UNITS.filter((u) => u.propertyId === id);

  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("All Units");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [rentInput, setRentInput] = useState<number>(0);

  if (!property) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-on-surface/40 font-medium">Property not found</p>
      </div>
    );
  }

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: replace with createUnit() server action
    setIsModalOpen(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const stats = {
    totalUnits: units.length,
    occupiedUnits: units.filter((u) => u.status === "occupied").length,
    vacantUnits: units.filter((u) => u.status === "available").length,
  };

  const filtered = units.filter((u) => {
    if (activeTab === "Occupied") return u.status === "occupied";
    if (activeTab === "Vacant") return u.status === "available";
    return true;
  });

  return (
    <div className="space-y-12 pb-12">
      {/* Toast */}
      {showToast && (
        <div className="fixed top-8 right-8 z-50 glass px-8 py-4 rounded-xl ambient-shadow text-on-surface font-bold text-sm">
          Unit added successfully
        </div>
      )}

      {/* ── Breadcrumb + Header ──────────────────────────────── */}
      <div className="space-y-8">
        <Link
          href="/dashboard/properties"
          className="inline-flex items-center gap-2 text-label-sm text-on-surface/40 hover:text-primary transition-colors"
        >
          <ChevronLeft size={14} /> Back to Properties
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <h1
              className="text-display-lg text-primary leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {property.name}
            </h1>
            <div className="flex items-center gap-2 text-on-surface/40 mt-2">
              <MapPin size={15} />
              <p className="text-sm font-bold uppercase tracking-widest">
                {property.address}, {property.city}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-12 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shrink-0"
          >
            <Plus size={18} /> Add Unit
          </button>
        </div>
      </div>

      {/* ── Portfolio Stats ──────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MiniStatCard title="Total Units" value={stats.totalUnits.toString()} />
        <MiniStatCard title="Occupied" value={stats.occupiedUnits.toString()} />
        <MiniStatCard
          title="Vacant"
          value={stats.vacantUnits.toString()}
          isUrgent={stats.vacantUnits > 0}
        />
        {/* Compliance card — tonal, no border */}
        <div className="bg-secondary-container/25 p-8 rounded-2xl ambient-shadow flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center text-on-secondary-container shrink-0">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p className="text-label-sm text-on-secondary-container/60">Compliance</p>
            <p
              className="text-xl font-bold text-on-secondary-container"
              style={{ fontFamily: "var(--font-display)" }}
            >
              94% Compliant
            </p>
          </div>
        </div>
      </div>

      {/* ── Tabs + Table ─────────────────────────────────────── */}
      <div className="space-y-6">
        {/* Tab strip — tonal pill strip, no underline borders */}
        <div className="flex bg-surface-container-low p-1.5 rounded-xl w-fit">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 text-label-sm rounded-lg transition-all ${
                activeTab === tab
                  ? "bg-surface-container-lowest text-primary ambient-shadow"
                  : "text-on-surface/40 hover:text-on-surface"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low">
              <tr>
                <th className="px-8 py-5 text-label-sm text-on-surface/40">Unit Details</th>
                <th className="px-8 py-5 text-label-sm text-on-surface/40">Monthly Rent</th>
                <th className="px-8 py-5 text-label-sm text-on-surface/40">Max Advance</th>
                <th className="px-8 py-5 text-label-sm text-on-surface/40">Status</th>
                <th className="px-8 py-5 text-label-sm text-on-surface/40 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((unit) => (
                <tr
                  key={unit.id}
                  className="bg-surface-container-lowest hover:bg-surface-container-low transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center text-xs font-bold text-primary shrink-0">
                        {unit.unitNumber}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">
                          {unit.bedrooms}-Bedroom Apt
                        </p>
                        <p className="text-label-sm text-on-surface/30 mt-0.5">
                          {property.name}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-bold text-on-surface">
                      GH₵ {unit.rentAmount.toLocaleString()}
                    </p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                        GH₵ {(unit.rentAmount * 6).toLocaleString()}
                        <ShieldCheck size={13} className="text-secondary" />
                      </p>
                      <p className="text-label-sm text-on-surface/30">6-month max guardrail</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <StatusBadge status={unit.status === "occupied" ? "occupied" : "vacant"} />
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {unit.status === "occupied" ? (
                        <button className="p-2 rounded-md hover:bg-surface-container-high text-on-surface/40 hover:text-primary transition-colors">
                          <Eye size={17} />
                        </button>
                      ) : (
                        <button className="flex items-center gap-2 h-9 px-4 bg-secondary-container text-on-secondary-container rounded-md text-label-sm hover:opacity-90 transition-opacity">
                          <UserPlus size={14} /> Invite
                        </button>
                      )}
                      <button className="p-2 rounded-md hover:bg-surface-container-high text-on-surface/40 hover:text-on-surface transition-colors">
                        <MoreVertical size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 6-Month Advance Rule + Calculator ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Rule banner */}
        <div className="lg:col-span-2 bg-primary p-12 rounded-2xl text-on-primary space-y-6 ambient-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-40 -mt-40 blur-3xl" />
          <div className="flex items-center gap-3 h-8 px-4 w-fit bg-on-primary/10 rounded-full">
            <ShieldCheck size={16} />
            <span className="text-label-sm text-on-primary">Legal Guardrail</span>
          </div>
          <h2
            className="text-headline-sm text-on-primary"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The 6-Month Advance Rule
          </h2>
          <p className="text-on-primary/70 font-medium leading-relaxed">
            Under the 2026 Housing Reform Taskforce, landlords are prohibited from demanding more
            than 6 months of rent in advance for residential units. RentTrack GH automatically
            calculates this ceiling for every unit to protect your legal standing.
          </p>
        </div>

        {/* Quick Calculator */}
        <div className="bg-surface-container-low p-8 rounded-2xl ambient-shadow flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-on-surface/40">
              <Calculator size={18} />
              <span className="text-label-sm">Quick Calculator</span>
            </div>
            <div className="space-y-2">
              <label className="text-label-sm text-on-surface/40">Monthly Rent Input</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-on-surface/40">
                  GH₵
                </span>
                <input
                  type="number"
                  placeholder="2,500"
                  className="w-full h-12 pl-14 pr-4 bg-surface-container-high rounded-md border-none text-sm font-bold text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
                  onChange={(e) => setRentInput(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          {/* Result — tonal, no border-t */}
          <div className="bg-surface-container-lowest rounded-xl p-5 space-y-1">
            <span className="text-label-sm text-on-surface/40">Max Legal Advance</span>
            <p
              className="text-2xl font-bold text-primary"
              style={{ fontFamily: "var(--font-display)" }}
            >
              GH₵ {(rentInput * 6).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* ── Add Unit Modal ───────────────────────────────────── */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Unit">
        <form onSubmit={handleAddUnit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-sm text-on-surface/60">Unit Number</label>
              <input
                type="text"
                required
                placeholder="e.g. B2"
                className="flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-sm text-on-surface/60">Type</label>
              <select className="flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 appearance-none">
                <option>Studio</option>
                <option>1-Bedroom</option>
                <option>2-Bedroom</option>
                <option>3-Bedroom</option>
                <option>Shop</option>
                <option>Office</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-label-sm text-on-surface/60">Monthly Rent (GHS)</label>
            <input
              type="number"
              required
              placeholder="e.g. 3500"
              className="flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
              onChange={(e) => setRentInput(Number(e.target.value))}
            />
            {rentInput > 0 && (
              <p className="text-label-sm text-secondary mt-1">
                Max legal advance: GH₵ {(rentInput * 6).toLocaleString()}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-label-sm text-on-surface/60">Initial Status</label>
            <select className="flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 appearance-none">
              <option value="available">Vacant</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full h-12 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors"
            >
              Save Unit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function MiniStatCard({
  title,
  value,
  isUrgent,
}: {
  title: string;
  value: string;
  isUrgent?: boolean;
}) {
  return (
    <div className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow space-y-2 relative overflow-hidden group">
      <p className="text-label-sm text-on-surface/40">{title}</p>
      <h3
        className={`text-display-lg leading-none ${isUrgent ? "text-error" : "text-on-surface"}`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </h3>
    </div>
  );
}

function StatusBadge({ status }: { status: "occupied" | "vacant" }) {
  const styles =
    status === "occupied"
      ? "bg-secondary-container text-on-secondary-container"
      : "bg-error-container text-on-error-container";

  return (
    <span
      className={`inline-flex items-center px-4 py-1 rounded-full text-label-sm ${styles}`}
    >
      {status}
    </span>
  );
}
