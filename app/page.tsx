export default function Home() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back, Kwame. Here's what's happening with your properties today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Properties" value="2" description="Across Accra and Tema" />
        <StatsCard title="Total Units" value="6" description="4 occupied, 2 available" />
        <StatsCard title="Active Tenants" value="5" description="+1 pending application" />
        <StatsCard title="Monthly Revenue" value="GHS 14,000" description="+12% from last month" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 p-6 border rounded-xl bg-card">
          <h2 className="text-lg font-semibold mb-4">Recent Payments</h2>
          <div className="text-sm text-muted-foreground italic">
            // Payment list will go here
          </div>
        </div>
        <div className="col-span-3 p-6 border rounded-xl bg-card">
          <h2 className="text-lg font-semibold mb-4">Recent Documents</h2>
          <div className="text-sm text-muted-foreground italic">
            // Document list will go here
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, value, description }: { title: string; value: string; description: string }) {
  return (
    <div className="p-6 border rounded-xl bg-card">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
