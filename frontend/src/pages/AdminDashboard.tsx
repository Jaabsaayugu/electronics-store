function AdminDashboard() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">Daily Sales</h2>
        <p className="text-slate-600">View today's total revenue, transactions, and payment methods.</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">Top Products</h2>
        <p className="text-slate-600">Track fast-moving electronics and low-stock alerts.</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">Branch Health</h2>
        <p className="text-slate-600">Monitor branch performance, profits, and operations.</p>
      </div>
      <div className="lg:col-span-2 rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">Revenue Trends</h2>
        <div className="h-64 rounded-2xl bg-slate-100 p-4 text-slate-500">Chart placeholder for weekly revenue.</div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">Low Stock Alerts</h2>
        <ul className="space-y-2 text-slate-600">
          <li>4 units left: Smart TV</li>
          <li>6 units left: Laptop</li>
          <li>2 units left: Phone charger bundle</li>
        </ul>
      </div>
    </section>
  );
}

export default AdminDashboard;
