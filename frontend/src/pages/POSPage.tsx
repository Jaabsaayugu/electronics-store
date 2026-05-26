function POSPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Point of Sale</h2>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">Live</span>
        </div>
        <div className="space-y-4">
          <input placeholder="Search product by name or barcode" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-medium mb-3">Current cart</h3>
            <div className="space-y-3 text-slate-700">
              <div className="flex items-center justify-between">
                <span>Smartphone x1</span>
                <span>45,000 KSh</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Laptop bag x1</span>
                <span>4,500 KSh</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-lg font-semibold">
              <span>Total</span>
              <span>49,500 KSh</span>
            </div>
          </div>
        </div>
      </section>
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Payments</h2>
        <div className="space-y-3">
          <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white">Pay with Cash</button>
          <button className="w-full rounded-2xl bg-amber-500 px-4 py-3 text-slate-900">Pay with M-Pesa</button>
          <button className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-700">Split payment</button>
          <button className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-700">Print receipt</button>
        </div>
      </section>
    </div>
  );
}

export default POSPage;
