function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="font-semibold">Total Revenue</h3>
          <p className="mt-2 text-3xl text-slate-900">KSh 1,250,000</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="font-semibold">Monthly Profit</h3>
          <p className="mt-2 text-3xl text-slate-900">KSh 315,000</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="font-semibold">M-Pesa Transactions</h3>
          <p className="mt-2 text-3xl text-slate-900">128</p>
        </div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Sales Trends</h2>
        <div className="h-72 rounded-2xl bg-slate-100 p-4">Trend chart placeholder with top-sellers and branch sales.</div>
      </div>
    </div>
  );
}

export default ReportsPage;
