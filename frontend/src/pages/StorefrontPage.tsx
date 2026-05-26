function StorefrontPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-3">Online Store</h2>
        <p className="text-slate-600">Browse products, place orders, and checkout with M-Pesa.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-3">Smartphone</h3>
          <p className="text-slate-600 mb-4">High-performance phone with IMEI tracking and warranty.</p>
          <div className="text-lg font-semibold">KSh 45,000</div>
        </article>
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-3">4K TV</h3>
          <p className="text-slate-600 mb-4">Premium display with extended warranty and delivery options.</p>
          <div className="text-lg font-semibold">KSh 72,000</div>
        </article>
        <article className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-3">Gaming Laptop</h3>
          <p className="text-slate-600 mb-4">Fast laptop bundle with bag and accessories included.</p>
          <div className="text-lg font-semibold">KSh 150,000</div>
        </article>
      </div>
    </div>
  );
}

export default StorefrontPage;
